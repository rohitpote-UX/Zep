<?php

namespace App\Filament\Widgets;

use App\Filament\Resources\EnquiryResource;
use App\Models\Enquiry;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class RecentEnquiriesWidget extends BaseWidget
{
    protected static ?int $sort = 2;

    protected int|string|array $columnSpan = 'full';

    public function table(Table $table): Table
    {
        return $table
            ->heading('Recent Enquiries')
            ->query(Enquiry::query()->latest()->limit(6))
            ->columns([
                Tables\Columns\TextColumn::make('reference_code')
                    ->label('Reference')
                    ->searchable(),
                Tables\Columns\TextColumn::make('name'),
                Tables\Columns\TextColumn::make('interested_service')
                    ->label('Service'),
                Tables\Columns\TextColumn::make('project_location')
                    ->label('Location'),
                Tables\Columns\TextColumn::make('status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        Enquiry::STATUS_NEW => 'warning',
                        Enquiry::STATUS_IN_REVIEW => 'info',
                        Enquiry::STATUS_CONTACTED => 'success',
                        default => 'gray',
                    }),
                Tables\Columns\TextColumn::make('created_at')
                    ->since()
                    ->label('Submitted'),
            ])
            ->actions([
                Tables\Actions\Action::make('open')
                    ->url(fn (Enquiry $record): string => EnquiryResource::getUrl('edit', ['record' => $record]))
                    ->label('Inspect'),
            ])
            ->paginated(false);
    }
}
