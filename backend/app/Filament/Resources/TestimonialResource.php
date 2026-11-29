<?php

namespace App\Filament\Resources;

use App\Filament\Resources\TestimonialResource\Pages;
use App\Models\Testimonial;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class TestimonialResource extends Resource
{
    protected static ?string $model = Testimonial::class;

    protected static ?string $navigationIcon = 'heroicon-o-chat-bubble-bottom-center-text';

    protected static ?string $navigationGroup = 'Company & Brand';

    protected static ?int $navigationSort = 4;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('client_name')->required()->maxLength(255),
            Forms\Components\TextInput::make('designation')->maxLength(255),
            Forms\Components\Select::make('related_project_id')
                ->relationship('relatedProject', 'title')
                ->searchable()
                ->preload(),
            Forms\Components\Toggle::make('is_approved')
                ->label('Approved for Public Website')
                ->helperText('Only approved testimonials appear in the public API.'),
            Forms\Components\Textarea::make('testimonial')->required()->rows(4)->columnSpanFull(),
            Forms\Components\FileUpload::make('profile_image')
                ->disk(fn () => config('zep.media_disk', 'public'))
                ->directory('testimonials')
                ->image()
                ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
                ->maxSize((int) config('zep.max_image_size_kb', 8192)),
            Forms\Components\TextInput::make('sort_order')->numeric()->default(0),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->reorderable('sort_order')
            ->defaultSort('sort_order')
            ->columns([
                Tables\Columns\TextColumn::make('client_name')->searchable(),
                Tables\Columns\TextColumn::make('designation'),
                Tables\Columns\TextColumn::make('relatedProject.title')->label('Project'),
                Tables\Columns\IconColumn::make('is_approved')->boolean()->label('Approved'),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListTestimonials::route('/'),
            'create' => Pages\CreateTestimonial::route('/create'),
            'edit' => Pages\EditTestimonial::route('/{record}/edit'),
        ];
    }
}
