<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class SmsService
{
    private string $token;
    private string $from;
    private string $endpoint = 'https://messaging-service.co.tz/api/sms/v2/text/single';

    public function __construct()
    {
        $this->token = config('services.nextsms.token', '');
        $this->from  = config('services.nextsms.from', 'AnnaCollect');
    }

    /**
     * Send an SMS to one or more recipients.
     * Phone numbers must be in E.164 format, e.g. 255716718040
     */
    public function send(string|array $to, string $text, string $reference = ''): void
    {
        if (empty($this->token)) {
            Log::warning('NextSMS: token not configured, SMS skipped.');
            return;
        }

        // Normalise phone numbers
        $to = is_array($to) ? array_map([$this, 'normalise'], $to) : $this->normalise($to);

        if (empty($to) || $to === '' || $to === []) {
            Log::warning('NextSMS: no valid recipient phone, SMS skipped.');
            return;
        }

        $payload = [
            'from'      => $this->from,
            'to'        => $to,
            'text'      => $text,
            'flash'     => 0,
            'reference' => $reference ?: uniqid('anna'),
        ];

        try {
            $response = Http::withToken($this->token)
                ->acceptJson()
                ->post($this->endpoint, $payload);

            if (! $response->successful()) {
                Log::error('NextSMS: send failed', [
                    'status' => $response->status(),
                    'body'   => $response->body(),
                ]);
            }
        } catch (\Throwable $e) {
            Log::error('NextSMS: exception', ['message' => $e->getMessage()]);
        }
    }

    /**
     * Convert a phone number to Tanzania E.164 (255xxxxxxxxx).
     * Handles: +255..., 255..., 07..., 06...
     */
    private function normalise(string $phone): string
    {
        $phone = preg_replace('/\D/', '', $phone); // strip non-digits

        if (str_starts_with($phone, '255') && strlen($phone) === 12) {
            return $phone;
        }

        if (str_starts_with($phone, '0') && strlen($phone) === 10) {
            return '255' . substr($phone, 1);
        }

        // Already 9 digits (local without leading 0)?
        if (strlen($phone) === 9) {
            return '255' . $phone;
        }

        return $phone; // return as-is and let the API validate
    }
}
