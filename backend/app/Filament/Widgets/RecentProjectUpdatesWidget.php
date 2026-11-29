<?php

namespace App\Filament\Widgets;

use App\Models\ProjectProgress;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class RecentProjectUpdatesWidget extends BaseWidget
{
    protected static ?int $sort = 3;

    protected int|string|array $columnSpan = 'full';

    public function table(Table $table): Table
    {
        return $table
            ->heading('Recent Project Progress Updates')
            ->query(ProjectProgress::query()->with('project')->latest('update_date')->latest('id')->limit(6))
            ->columns([
                Tables\Columns\TextColumn::make('project.title')
                    ->label('Project'),
                Tables\Columns\TextColumn::make('stage_name')
                    ->label('Stage'),
                Tables\Columns\IconColumn::make('is_progress_approved')
                    ->boolean()
                    ->label('Progress Approved'),
                Tables\Columns\TextColumn::make('progress_percentage')
                    ->label('Progress %')
                    ->formatStateUsing(fn ($state, ProjectProgress $record): string => $record->is_progress_approved && $state !== null ? "{$state}%" : 'Withheld'),
                Tables\Columns\TextColumn::make('update_date')
                    ->date()
                    ->label('Update Date'),
            ])
            ->paginated(false);
    }
}
