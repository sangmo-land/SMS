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
            $baseUrl = config('services.infobip.base_url');
            $apiKey = config('services.infobip.api_key');

            if (! $apiKey) {
                throw new \RuntimeException('Infobip API key is not configured.');
            }

            $message->loadMissing('origin');

            $response = Http::withHeaders([
                'Authorization' => 'App '.$apiKey,
                'Accept' => 'application/json',
                'Content-Type' => 'application/json',
            ])
                ->timeout(config('services.infobip.timeout'))
                ->post($baseUrl.'/sms/3/messages', [
                    'messages' => [
                        [
                            'from' => $this->senderFor($message),
                            'destinations' => [
                                [
                                    'to' => $this->recipientFor($message),
                                ],
                            ],
                            'text' => $message->content,
                        ],
                    ],
                ]);

            if ($response->failed()) {
                throw new \RuntimeException(
                    $response->json('requestError.serviceException.text')
                    ?? $response->json('message')
                    ?? 'Infobip rejected the SMS request.'
                );
            }

            $providerMessage = $response->json('messages.0', []);
            $providerStatus = Str::upper($providerMessage['status']['groupName'] ?? '');

            $message->update([
                'provider' => 'infobip',
                'provider_message_id' => $providerMessage['messageId'] ?? null,
                'status' => $providerStatus === 'REJECTED' ? 'failed' : 'sent',
                'error_message' => $providerStatus === 'REJECTED'
                    ? ($providerMessage['status']['description'] ?? 'Infobip rejected the message.')
                    : null,
                'sent_at' => now(),
            ]);
        } catch (\Throwable $e) {
            $message->update([
                'provider' => 'infobip',
                'status' => 'failed',
                'error_message' => $e->getMessage(),
            ]);
        }

        return $message;
    }

    private function senderFor(SmsMessage $message): string
    {
        $candidate = $message->origin?->code ?: $message->origin?->name;
        $sender = Str::of($candidate ?: config('services.infobip.default_sender'))
            ->replaceMatches('/[^A-Za-z0-9]/', '')
            ->substr(0, 11)
            ->toString();

        return strlen($sender) >= 3
            ? $sender
            : config('services.infobip.default_sender');
    }

    private function recipientFor(SmsMessage $message): string
    {
        return Str::of($message->recipient_phone)
            ->replaceMatches('/[^0-9]/', '')
            ->toString();
    }
}
