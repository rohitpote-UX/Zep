<?php

namespace App\Filament\Resources;

use App\Filament\Resources\CareerApplicationResource\Pages;
use App\Models\CareerApplication;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class CareerApplicationResource extends Resource
{
    protected static ?string $model = CareerApplication::class;

    protected static ?string $navigationIcon = 'heroicon-o-document-check';

    protected static ?string $navigationGroup = 'Leads & Recruitment';

    protected static ?int $navigationSort = 3;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('reference_code')->disabled(),
            Forms\Components\Select::make('status')
                ->options([
                    CareerApplication::STATUS_RECEIVED => 'Received',
                    CareerApplication::STATUS_SHORTLISTED => 'Shortlisted',
                    CareerApplication::STATUS_INTERVIEWING => 'Interviewing',
                    CareerApplication::STATUS_ARCHIVED => 'Archived',
                ])
                ->required(),
            Forms\Components\TextInput::make('applicant_name')->disabled(),
            Forms\Components\TextInput::make('email')->disabled(),
            Forms\Components\TextInput::make('phone')->disabled(),
            Forms\Components\TextInput::make('position')->disabled(),
            Forms\Components\TextInput::make('resume_original_name')->label('Uploaded Resume')->disabled(),
            Forms\Components\Textarea::make('message')->disabled()->rows(4)->columnSpanFull(),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                Tables\Columns\TextColumn::make('reference_code')->searchable(),
                Tables\Columns\TextColumn::make('applicant_name')->searchable(),
                Tables\Columns\TextColumn::make('position')->searchable(),
                Tables\Columns\TextColumn::make('resume_original_name')->label('Resume'),
                Tables\Columns\TextColumn::make('status')->badge(),
                Tables\Columns\TextColumn::make('created_at')->dateTime(),
            ])
            ->actions([
                Tables\Actions\Action::make('download_resume')
                    ->label('Download Resume')
                    ->icon('heroicon-o-arrow-down-tray')
                    ->url(fn (CareerApplication $record): string => route('admin.career-applications.resume', $record))
                    ->openUrlInNewTab(),
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListCareerApplications::route('/'),
            'edit' => Pages\EditCareerApplication::route('/{record}/edit'),
        ];
    }
}
