<?php

namespace App\Services\Sms;

use App\Models\SmsMessage;

class SmsProviderService
{
    public function send(SmsMessage $message): SmsMessage
    {
        try {
            // TODO: integrate a real SMS provider API here, such as Infobip, Twilio, Vonage, or Sinch.
            $message->update([
                'provider' => 'manual-placeholder',
                'provider_message_id' => null,
                'status' => 'sent',
                'sent_at' => now(),
            ]);
        } catch (\Throwable $e) {
            $message->update([
                'status' => 'failed',
                'error_message' => $e->getMessage(),
            ]);
        }

        return $message;
    }
}
