<?php

namespace App\Http\Controllers;

use App\Services\SmsService;
use App\Traits\EmbedImage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    use EmbedImage;

    public function checkout(): Response
    {
        return Inertia::render('Order/Checkout');
    }

    public function store(Request $request, SmsService $sms): RedirectResponse
    {
        $data = $request->validate([
            'name'             => 'required|string|max:255',
            'email'            => 'required|email',
            'phone'            => 'required|string|max:30',
            'address'          => 'nullable|string|max:500',
            'notes'            => 'nullable|string|max:2000',
            'items'            => 'required|array|min:1',
            'items.*.name'     => 'required|string',
            'items.*.price'    => 'required|string',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.category' => 'nullable|string',
            'items.*.slug'     => 'nullable|string',
            'subtotal'         => 'required|string',
        ]);

        // Enrich each item with the image path (for CID embedding) and a direct link
        $data['items'] = collect($data['items'])->map(function ($item) {
            if (!empty($item['slug'])) {
                $item['image_path']  = $this->productImagePath($item['slug']);
                $item['product_url'] = config('app.url') . '/products/' . $item['slug'];
            }
            return $item;
        })->toArray();

        // ── Email: notify store owner ────────────────────────────────
        try {
            Mail::send('emails.order-notification', ['order' => $data], function ($message) use ($data) {
                $message->to(env('MAIL_OWNER_ADDRESS', 'info@annacollections.co.tz'), 'Anna Collections')
                        ->subject("New Order Request from {$data['name']}")
                        ->replyTo($data['email'], $data['name']);
            });
        } catch (\Throwable $e) {
            Log::error('Order owner email failed: ' . $e->getMessage(), $data);
        }

        // ── Email: confirm to customer ───────────────────────────────
        try {
            Mail::send('emails.order-confirmation', ['order' => $data], function ($message) use ($data) {
                $message->to($data['email'], $data['name'])
                        ->subject('Your Order Request — Anna Collections');
            });
        } catch (\Throwable $e) {
            Log::error('Order customer email failed: ' . $e->getMessage(), ['email' => $data['email']]);
        }

        // ── SMS: notify store owner ──────────────────────────────────
        $ownerPhone = config('services.nextsms.owner_phone');
        if ($ownerPhone) {
            $itemCount = array_sum(array_column($data['items'], 'quantity'));
            $subtotal  = number_format((float) str_replace(',', '', $data['subtotal']));
            $sms->send(
                $ownerPhone,
                "New order from {$data['name']} | {$itemCount} item(s) | TZS {$subtotal} | Phone: {$data['phone']}"
            );
        }

        // ── SMS: confirm to customer ─────────────────────────────────
        $sms->send(
            $data['phone'],
            "Hi {$data['name']}, your Anna Collections order is received! We'll contact you in 24hrs to confirm. -Anna Collections"
        );

        return back()->with('success', true);
    }
}
