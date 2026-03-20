<?php

namespace App\Http\Controllers;

use App\Services\SmsService;
use App\Traits\EmbedImage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class EnquiryController extends Controller
{
    use EmbedImage;

    public function store(Request $request, SmsService $sms): RedirectResponse
    {
        $data = $request->validate([
            'name'         => 'required|string|max:255',
            'email'        => 'required|email',
            'phone'        => 'nullable|string|max:30',
            'product_name' => 'required|string|max:255',
            'product_slug' => 'required|string|max:255',
            'message'      => 'required|string|max:2000',
        ]);

        // Attach product image path (for CID embedding) + link
        $data['image_path']  = $this->productImagePath($data['product_slug']);
        $data['product_url'] = config('app.url') . '/products/' . $data['product_slug'];

        // ── Email: notify store owner ────────────────────────────────
        try {
            Mail::send('emails.enquiry-notification', ['enquiry' => $data], function ($message) use ($data) {
                $message->to(env('MAIL_OWNER_ADDRESS', 'info@annacollections.co.tz'), 'Anna Collections')
                        ->subject("Enquiry: {$data['product_name']} — {$data['name']}")
                        ->replyTo($data['email'], $data['name']);
            });
        } catch (\Throwable $e) {
            Log::error('Enquiry owner email failed: ' . $e->getMessage(), $data);
        }

        // ── Email: confirm to customer ───────────────────────────────
        try {
            Mail::send('emails.enquiry-confirmation', ['enquiry' => $data], function ($message) use ($data) {
                $message->to($data['email'], $data['name'])
                        ->subject("Your Enquiry: {$data['product_name']} — Anna Collections");
            });
        } catch (\Throwable $e) {
            Log::error('Enquiry customer email failed: ' . $e->getMessage(), ['email' => $data['email']]);
        }

        // ── SMS: notify store owner ──────────────────────────────────
        $ownerPhone = config('services.nextsms.owner_phone');
        if ($ownerPhone) {
            $phone = !empty($data['phone']) ? $data['phone'] : 'N/A';
            // Keep under 160 chars
            $text = "Enquiry: {$data['product_name']}\nFrom: {$data['name']} | {$phone}\nCheck email for details.";
            $sms->send($ownerPhone, $text);
        }

        // ── SMS: confirm to customer ─────────────────────────────────
        if (!empty($data['phone'])) {
            $text = "Hi {$data['name']}, your enquiry about {$data['product_name']} at Anna Collections is received. We'll be in touch soon!";
            $sms->send($data['phone'], $text);
        }

        return back()->with('enquiry_sent', true);
    }
}
