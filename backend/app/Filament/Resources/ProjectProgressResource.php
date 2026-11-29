<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProjectProgressResource\Pages;
use App\Models\ProjectProgress;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class ProjectProgressResource extends Resource
{
    protected static ?string $model = ProjectProgress::class;

    protected static ?string $navigationIcon = 'heroicon-o-chart-bar';

    protected static ?string $navigationGroup = 'Portfolio';

    protected static ?int $navigationSort = 4;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Select::make('project_id')
                ->relationship('project', 'title')
                ->required()
                ->searchable()
                ->preload(),
            Forms\Components\TextInput::make('stage_name')->required()->maxLength(255),
            Forms\Components\DatePicker::make('update_date'),
            Forms\Components\Toggle::make('is_progress_approved')
                ->label('Progress % Approved by Company')
                ->live(),
            Forms\Components\TextInput::make('progress_percentage')
                ->numeric()
                ->minValue(0)
                ->maxValue(100)
                ->suffix('%')
                ->visible(fn (Forms\Get $get) => (bool) $get('is_progress_approved')),
            Forms\Components\Select::make('media_id')
                ->relationship('media', 'alt_text')
                ->searchable(),
            Forms\Components\Toggle::make('is_published')->default(false),
            Forms\Components\Textarea::make('description')->rows(4)->columnSpanFull(),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('update_date', 'desc')
            ->columns([
                Tables\Columns\TextColumn::make('project.title')->searchable(),
                Tables\Columns\TextColumn::make('stage_name')->searchable(),
                Tables\Columns\IconColumn::make('is_progress_approved')->boolean()->label('Approved'),
                Tables\Columns\TextColumn::make('progress_percentage')
                    ->formatStateUsing(fn ($state, ProjectProgress $record): string => $record->is_progress_approved && $state !== null ? "{$state}%" : 'Withheld'),
                Tables\Columns\TextColumn::make('update_date')->date(),
                Tables\Columns\IconColumn::make('is_published')->boolean(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListProjectProgress::route('/'),
            'create' => Pages\CreateProjectProgress::route('/create'),
            'edit' => Pages\EditProjectProgress::route('/{record}/edit'),
        ];
    }
}
