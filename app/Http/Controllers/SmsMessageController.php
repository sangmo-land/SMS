<?php

namespace App\Http\Controllers;

use App\Models\Bank;
use App\Models\Network;
use App\Models\SmsMessage;
use App\Services\Sms\SmsProviderService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class SmsMessageController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', 'in:draft,pending,sent,failed,delivered'],
            'origin_type' => ['nullable', 'in:network,bank'],
        ]);

        $originTypes = [
            'network' => Network::class,
            'bank' => Bank::class,
        ];

        $messages = SmsMessage::query()
            ->with(['origin', 'user'])
            ->where('user_id', Auth::id())
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($query) use ($search) {
                    $query
                        ->where('recipient_phone', 'like', "%{$search}%")
                        ->orWhere('content', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['origin_type'] ?? null, fn ($query, string $type) => $query->where('origin_type', $originTypes[$type]))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Sms/Index', [
            'messages' => $messages,
            'filters' => [
                'search' => $filters['search'] ?? '',
                'status' => $filters['status'] ?? '',
                'origin_type' => $filters['origin_type'] ?? '',
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Sms/Create', [
            'networks' => Network::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(),
            'banks' => Bank::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(),
        ]);
    }

    public function store(Request $request, SmsProviderService $smsProviderService): RedirectResponse
    {
        $rawRecipientPhone = $request->string('recipient_phone')->toString();

        if (preg_match('/[A-Za-z]/', $rawRecipientPhone)) {
            throw ValidationException::withMessages([
                'recipient_phone' => 'Enter a real recipient number in international format, for example +237612345678. Do not use placeholder letters.',
            ]);
        }

        $request->merge([
            'recipient_phone' => $this->normalizeRecipientPhone($rawRecipientPhone),
        ]);

        $validated = $request->validate([
            'recipient_phone' => [
                'required',
                'string',
                'max:16',
                'regex:/^\+[1-9]\d{7,14}$/',
            ],
            'content' => ['required', 'string', 'max:1000'],
            'origin_category' => ['required', 'in:network,bank'],
            'origin_id' => ['required', 'integer'],
        ], [
            'recipient_phone.regex' => 'Enter a real recipient number in international format, for example +237612345678. Do not use placeholder letters.',
        ]);

        $origin = $validated['origin_category'] === 'network'
            ? Network::query()->where('is_active', true)->findOrFail($validated['origin_id'])
            : Bank::query()->where('is_active', true)->findOrFail($validated['origin_id']);

        $message = SmsMessage::create([
            'user_id' => Auth::id(),
            'recipient_phone' => $validated['recipient_phone'],
            'content' => $validated['content'],
            'origin_type' => $validated['origin_category'],
            'origin_id' => $origin->id,
            'status' => 'pending',
        ]);

        $smsProviderService->send($message);

        if ($message->status === 'failed') {
            return redirect()
                ->route('sms.index')
                ->with('error', $message->error_message ?? 'Twilio could not send the SMS message.');
        }

        return redirect()
            ->route('sms.index')
            ->with('success', 'SMS message sent successfully.');
    }

    private function normalizeRecipientPhone(string $phone): string
    {
        $normalized = Str::of($phone)
            ->trim()
            ->replaceMatches('/[^\d+]/', '')
            ->replaceMatches('/(?!^)\+/', '')
            ->toString();

        return Str::startsWith($normalized, '+') ? $normalized : '+'.$normalized;
    }
}
