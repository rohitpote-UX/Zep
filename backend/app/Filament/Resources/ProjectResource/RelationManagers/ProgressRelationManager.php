<?php

namespace App\Filament\Resources\ProjectResource\RelationManagers;

use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;

class ProgressRelationManager extends RelationManager
{
    protected static string $relationship = 'progressUpdates';

    protected static ?string $title = 'Construction Progress Updates';

    public function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('stage_name')
                ->required()
                ->maxLength(255),
            Forms\Components\DatePicker::make('update_date')
                ->label('Verified Update Date'),
            Forms\Components\Toggle::make('is_progress_approved')
                ->label('Progress % Approved by Company')
                ->helperText('Percentage values are hidden from the public API unless explicitly approved.')
                ->live(),
            Forms\Components\TextInput::make('progress_percentage')
                ->numeric()
                ->minValue(0)
                ->maxValue(100)
                ->suffix('%')
                ->visible(fn (Forms\Get $get) => (bool) $get('is_progress_approved')),
            Forms\Components\Select::make('media_id')
                ->label('Supporting Progress Media')
                ->relationship('media', 'alt_text')
                ->searchable(),
            Forms\Components\Toggle::make('is_published')
                ->label('Publish Update')
                ->default(false),
            Forms\Components\Textarea::make('description')
                ->rows(3)
                ->columnSpanFull(),
        ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('stage_name'),
                Tables\Columns\IconColumn::make('is_progress_approved')->boolean()->label('Approved'),
                Tables\Columns\TextColumn::make('progress_percentage')
                    ->formatStateUsing(fn ($state, $record): string => $record->is_progress_approved && $state !== null ? "{$state}%" : 'Withheld'),
                Tables\Columns\TextColumn::make('update_date')->date(),
                Tables\Columns\IconColumn::make('is_published')->boolean()->label('Published'),
            ])
            ->headerActions([
                Tables\Actions\CreateAction::make(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }
}
