<?php

namespace App\Services\Sms;

use App\Models\SmsMessage;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class SmsProviderService
{
    public function send(SmsMessage $message): SmsMessage
    {
        try {
            $baseUrl = config('services.twilio.base_url');
            $accountSid = config('services.twilio.account_sid');
            $authToken = config('services.twilio.auth_token');
            $messagingServiceSid = config('services.twilio.messaging_service_sid');
            $from = config('services.twilio.from');

            if (! $accountSid || ! $authToken) {
                throw new \RuntimeException('Twilio account SID and auth token are not configured.');
            }

            if (! $messagingServiceSid && ! $from) {
                throw new \RuntimeException('Twilio from number or messaging service SID is not configured.');
            }

            $message->loadMissing('origin');

            $payload = [
                'To' => $this->recipientFor($message),
                'Body' => $message->content,
            ];

            if ($messagingServiceSid) {
                $payload['MessagingServiceSid'] = $messagingServiceSid;
            } else {
                $payload['From'] = $from;
            }

            $response = Http::asForm()
                ->withOptions($this->httpOptions())
                ->withBasicAuth($accountSid, $authToken)
                ->timeout(config('services.twilio.timeout'))
                ->post("{$baseUrl}/2010-04-01/Accounts/{$accountSid}/Messages.json", $payload);

            if ($response->failed()) {
                throw new \RuntimeException($this->failedResponseMessage($response->json()));
            }

            $status = $this->statusFor($response->json('status'));

            $message->update([
                'provider' => 'twilio',
                'provider_message_id' => $response->json('sid'),
                'status' => $status,
                'error_message' => $status === 'failed'
                    ? ($response->json('error_message') ?? 'Twilio could not send the message.')
                    : null,
                'sent_at' => now(),
                'delivered_at' => $status === 'delivered' ? now() : null,
            ]);
        } catch (\Throwable $e) {
            $message->update([
                'provider' => 'twilio',
                'status' => 'failed',
                'error_message' => $this->exceptionMessage($e),
            ]);
        }

        return $message;
    }

    private function recipientFor(SmsMessage $message): string
    {
        $phone = Str::of($message->recipient_phone)
            ->replaceMatches('/[^\d+]/', '')
            ->toString();

        return Str::startsWith($phone, '+') ? $phone : '+'.$phone;
    }

    private function httpOptions(): array
    {
        $caBundle = $this->caBundlePath();

        return [
            'verify' => $caBundle ?: (bool) config('services.twilio.verify_ssl', true),
            'connect_timeout' => (int) config('services.twilio.connect_timeout', 15),
        ];
    }

    private function caBundlePath(): ?string
    {
        $path = config('services.twilio.ca_bundle');

        if (! $path) {
            return null;
        }

        return preg_match('/^[A-Za-z]:[\\\\\\/]/', $path) || Str::startsWith($path, ['/', '\\'])
            ? $path
            : base_path($path);
    }

    private function failedResponseMessage(array $response): string
    {
        $code = $response['code'] ?? null;
        $message = $response['message'] ?? null;

        if ($code === 21211 || Str::contains($message, "Invalid 'To' Phone Number")) {
            return 'The recipient phone number is not valid for Twilio. Enter a real E.164 number, for example +237612345678.';
        }

        return $message ?? 'Twilio rejected the SMS request.';
    }

    private function exceptionMessage(\Throwable $e): string
    {
        if (Str::contains($e->getMessage(), ['cURL error 28', 'timed out'])) {
            return 'Twilio did not respond before the request timed out. Check your internet connection, firewall, or proxy, then try again.';
        }

        return $e->getMessage();
    }

    private function statusFor(?string $twilioStatus): string
    {
        return match ($twilioStatus) {
            'delivered' => 'delivered',
            'failed', 'undelivered' => 'failed',
            default => 'sent',
        };
    }
}
