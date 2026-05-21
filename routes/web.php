<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SmsMessageController;
use App\Models\Bank;
use App\Models\Network;
use App\Models\SmsMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function (Request $request) {
    return $request->user()
        ? redirect()->route('dashboard')
        : redirect()->route('login');
});

Route::get('/dashboard', function (Request $request) {
    $messages = SmsMessage::query()
        ->where('user_id', $request->user()->id);

    $totalMessages = (clone $messages)->count();
    $sentMessages = (clone $messages)->whereIn('status', ['sent', 'delivered'])->count();
    $failedMessages = (clone $messages)->where('status', 'failed')->count();
    $pendingMessages = (clone $messages)->where('status', 'pending')->count();

    return Inertia::render('Dashboard', [
        'stats' => [
            'total' => $totalMessages,
            'sent' => $sentMessages,
            'pending' => $pendingMessages,
            'failed' => $failedMessages,
            'delivery_rate' => $totalMessages > 0
                ? round(($sentMessages / $totalMessages) * 100)
                : 0,
            'active_networks' => Network::query()->where('is_active', true)->count(),
            'active_banks' => Bank::query()->where('is_active', true)->count(),
        ],
        'recentMessages' => (clone $messages)
            ->with('origin')
            ->latest()
            ->limit(5)
            ->get(),
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/sms', [SmsMessageController::class, 'index'])->name('sms.index');
    Route::get('/sms/create', [SmsMessageController::class, 'create'])->name('sms.create');
    Route::post('/sms', [SmsMessageController::class, 'store'])->name('sms.store');
});

require __DIR__.'/auth.php';
