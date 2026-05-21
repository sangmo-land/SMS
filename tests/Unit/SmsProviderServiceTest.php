<?php

namespace Tests\Unit;

use App\Models\Network;
use App\Models\SmsMessage;
use App\Models\User;
use App\Services\Sms\SmsProviderService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class SmsProviderServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_sends_sms_through_twilio(): void
    {
        config([
            'services.twilio.base_url' => 'https://api.twilio.com',
            'services.twilio.account_sid' => 'AC123',
            'services.twilio.auth_token' => 'secret',
            'services.twilio.from' => '+15551234567',
            'services.twilio.messaging_service_sid' => null,
            'services.twilio.timeout' => 15,
        ]);

        Http::fake([
            'api.twilio.com/*' => Http::response([
                'sid' => 'SM123',
                'status' => 'queued',
            ], 201),
        ]);

        $origin = Network::create([
            'name' => 'MTN',
            'code' => 'MTN',
            'country' => 'CM',
            'is_active' => true,
        ]);

        $message = SmsMessage::create([
            'user_id' => User::factory()->create()->id,
            'recipient_phone' => '237 612 345 678',
            'content' => 'Hello from SignalDesk',
            'origin_type' => 'network',
            'origin_id' => $origin->id,
            'status' => 'pending',
        ]);

        app(SmsProviderService::class)->send($message);

        Http::assertSent(function ($request) {
            return $request->method() === 'POST'
                && $request->url() === 'https://api.twilio.com/2010-04-01/Accounts/AC123/Messages.json'
                && $request->hasHeader('Authorization', 'Basic '.base64_encode('AC123:secret'))
                && $request->data()['To'] === '+237612345678'
                && $request->data()['From'] === '+15551234567'
                && $request->data()['Body'] === 'Hello from SignalDesk';
        });

        $this->assertDatabaseHas('sms_messages', [
            'id' => $message->id,
            'provider' => 'twilio',
            'provider_message_id' => 'SM123',
            'status' => 'sent',
            'error_message' => null,
        ]);
    }
}
