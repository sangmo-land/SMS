<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Bank extends Model
{
    /** @use HasFactory<\Database\Factories\BankFactory> */
    use HasFactory;

    protected $fillable = [
        'name',
        'code',
        'country',
        'is_active',
    ];

    public function smsMessages()
    {
        return $this->morphMany(SmsMessage::class, 'origin');
    }
}
