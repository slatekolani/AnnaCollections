<?php

namespace App\Http\Controllers;

use App\Services\SmsService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;

class AppointmentController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('BookAppointment');
    }

    public function store(Request $request, SmsService $sms): RedirectResponse
    {
        $data = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email',
            'phone'   => 'nullable|string|max:30',
            'service' => 'required|string',
            'date'    => 'nullable|string|max:100',
            'message' => 'nullable|string|max:2000',
        ]);

        // ── Email: notify store owner ────────────────────────────────
        try {
            Mail::send('emails.appointment-notification', ['appt' => $data], function ($message) use ($data) {
                $message->to(env('MAIL_OWNER_ADDRESS', 'info@annacollections.co.tz'), 'Anna Collections')
                        ->subject("Appointment Request from {$data['name']}: {$data['service']}")
                        ->replyTo($data['email'], $data['name']);
            });
        } catch (\Throwable $e) {
            Log::error('Appointment owner email failed: ' . $e->getMessage(), $data);
        }

        // ── Email: confirm to customer ───────────────────────────────
        try {
            Mail::send('emails.appointment-confirmation', ['appt' => $data], function ($message) use ($data) {
                $message->to($data['email'], $data['name'])
                        ->subject('Your Appointment Request — Anna Collections');
            });
        } catch (\Throwable $e) {
            Log::error('Appointment customer email failed: ' . $e->getMessage(), ['email' => $data['email']]);
        }

        // ── SMS: notify store owner ──────────────────────────────────
        $ownerPhone = config('services.nextsms.owner_phone');
        if ($ownerPhone) {
            $phone = !empty($data['phone']) ? " | {$data['phone']}" : '';
            $date  = !empty($data['date']) ? " | {$data['date']}" : '';
            // Keep under 160 chars
            $sms->send(
                $ownerPhone,
                "New appointment: {$data['name']}{$phone} | {$data['service']}{$date} | Check email."
            );
        }

        // ── SMS: confirm to customer (only if phone provided) ────────
        if (!empty($data['phone'])) {
            // Keep under 160 chars
            $sms->send(
                $data['phone'],
                "Hi {$data['name']}, your appointment at Anna Collections is received. We'll confirm shortly! -Anna Collections"
            );
        }

        return back()->with('success', true);
    }
}
