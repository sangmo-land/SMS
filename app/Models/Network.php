<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Network extends Model
{
    /** @use HasFactory<\Database\Factories\NetworkFactory> */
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
