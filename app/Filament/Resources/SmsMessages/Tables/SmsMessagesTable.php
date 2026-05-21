<?php

namespace App\Filament\Resources\SmsMessages\Tables;

use App\Models\Bank;
use App\Models\Network;
use Filament\Actions\ViewAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;

class SmsMessagesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('recipient_phone')
                    ->label('Phone')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('content')
                    ->limit(60)
                    ->searchable(),
                TextColumn::make('origin.name')
                    ->label('Origin')
                    ->searchable(),
                TextColumn::make('origin_type')
                    ->label('Origin type')
                    ->formatStateUsing(fn (?string $state): string => ucfirst($state ?? ''))
                    ->sortable(),
                TextColumn::make('status')
                    ->badge()
                    ->sortable(),
                TextColumn::make('error_message')
                    ->label('Failed error')
                    ->limit(50)
                    ->toggleable(),
                TextColumn::make('provider')
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('sent_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(),
                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable(),
            ])
            ->filters([
                SelectFilter::make('status')
                    ->options([
                        'draft' => 'Draft',
                        'pending' => 'Pending',
                        'sent' => 'Sent',
                        'failed' => 'Failed',
                        'delivered' => 'Delivered',
                    ]),
                SelectFilter::make('origin_type')
                    ->label('Origin type')
                    ->options([
                        'network' => 'Network',
                        'bank' => 'Bank',
                    ]),
            ])
            ->recordActions([
                ViewAction::make(),
            ])
            ->defaultSort('created_at', 'desc');
    }
}
