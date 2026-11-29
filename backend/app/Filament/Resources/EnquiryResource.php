<?php

namespace App\Filament\Resources;

use App\Filament\Resources\EnquiryResource\Pages;
use App\Models\Enquiry;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class EnquiryResource extends Resource
{
    protected static ?string $model = Enquiry::class;

    protected static ?string $navigationIcon = 'heroicon-o-inbox-arrow-down';

    protected static ?string $navigationGroup = 'Leads & Recruitment';

    protected static ?int $navigationSort = 1;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('reference_code')->disabled(),
            Forms\Components\Select::make('status')
                ->options([
                    Enquiry::STATUS_NEW => 'New',
                    Enquiry::STATUS_IN_REVIEW => 'In Review',
                    Enquiry::STATUS_CONTACTED => 'Contacted',
                    Enquiry::STATUS_ARCHIVED => 'Archived',
                ])
                ->required(),
            Forms\Components\TextInput::make('name')->disabled(),
            Forms\Components\TextInput::make('phone')->disabled(),
            Forms\Components\TextInput::make('email')->disabled(),
            Forms\Components\TextInput::make('interested_service')->disabled(),
            Forms\Components\TextInput::make('project_location')->disabled(),
            Forms\Components\TextInput::make('source_page')->disabled(),
            Forms\Components\Textarea::make('message')->disabled()->rows(4)->columnSpanFull(),
            Forms\Components\Textarea::make('admin_notes')->rows(4)->columnSpanFull(),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                Tables\Columns\TextColumn::make('reference_code')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('name')->searchable(),
                Tables\Columns\TextColumn::make('email')->searchable(),
                Tables\Columns\TextColumn::make('interested_service'),
                Tables\Columns\TextColumn::make('project_location'),
                Tables\Columns\TextColumn::make('status')->badge()->color(fn (string $state): string => match ($state) {
                    Enquiry::STATUS_NEW => 'warning',
                    Enquiry::STATUS_IN_REVIEW => 'info',
                    Enquiry::STATUS_CONTACTED => 'success',
                    default => 'gray',
                }),
                Tables\Columns\TextColumn::make('created_at')->dateTime()->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('status')->options([
                    Enquiry::STATUS_NEW => 'New',
                    Enquiry::STATUS_IN_REVIEW => 'In Review',
                    Enquiry::STATUS_CONTACTED => 'Contacted',
                    Enquiry::STATUS_ARCHIVED => 'Archived',
                ]),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListEnquiries::route('/'),
            'edit' => Pages\EditEnquiry::route('/{record}/edit'),
        ];
    }
}
