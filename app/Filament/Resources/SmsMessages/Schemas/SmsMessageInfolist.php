<?php

namespace App\Filament\Resources\SmsMessages\Schemas;

use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Schema;

class SmsMessageInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextEntry::make('user.name')
                    ->label('User'),
                TextEntry::make('recipient_phone')
                    ->label('Recipient phone'),
                TextEntry::make('content')
                    ->columnSpanFull(),
                TextEntry::make('origin.name')
                    ->label('Origin'),
                TextEntry::make('origin_type')
                    ->label('Origin type')
                    ->formatStateUsing(fn (?string $state): string => class_basename($state ?? '')),
                TextEntry::make('status')
                    ->badge(),
                TextEntry::make('provider'),
                TextEntry::make('provider_message_id')
                    ->label('Provider message ID'),
                TextEntry::make('error_message')
                    ->label('Failed error message')
                    ->columnSpanFull(),
                TextEntry::make('sent_at')
                    ->dateTime(),
                TextEntry::make('delivered_at')
                    ->dateTime(),
                TextEntry::make('created_at')
                    ->dateTime(),
            ]);
    }
}
