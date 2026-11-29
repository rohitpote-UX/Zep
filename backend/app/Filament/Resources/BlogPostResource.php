<?php

namespace App\Filament\Resources;

use App\Filament\Resources\BlogPostResource\Pages;
use App\Models\BlogPost;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Support\Str;

class BlogPostResource extends Resource
{
    protected static ?string $model = BlogPost::class;

    protected static ?string $navigationIcon = 'heroicon-o-document-text';

    protected static ?string $navigationGroup = 'Editorial';

    protected static ?int $navigationSort = 1;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('title')
                ->required()
                ->live(onBlur: true)
                ->afterStateUpdated(fn (Forms\Set $set, ?string $state) => $set('slug', Str::slug((string) $state)))
                ->maxLength(255),
            Forms\Components\TextInput::make('slug')->required()->unique(ignoreRecord: true)->maxLength(255),
            Forms\Components\Select::make('category_id')
                ->relationship('category', 'name')
                ->required()
                ->preload(),
            Forms\Components\TextInput::make('author')->required()->maxLength(255),
            Forms\Components\TextInput::make('author_role')->maxLength(255),
            Forms\Components\TextInput::make('reading_time_minutes')->numeric()->default(4)->minValue(1),
            Forms\Components\DateTimePicker::make('published_at'),
            Forms\Components\Toggle::make('is_published')->default(false),
            Forms\Components\Toggle::make('is_featured')->default(false),
            Forms\Components\FileUpload::make('featured_image')
                ->disk(fn () => config('zep.media_disk', 'public'))
                ->directory('blog')
                ->image()
                ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
                ->maxSize((int) config('zep.max_image_size_kb', 8192))
                ->columnSpanFull(),
            Forms\Components\Textarea::make('excerpt')->rows(3)->columnSpanFull(),
            Forms\Components\RichEditor::make('content')->required()->columnSpanFull(),
            Forms\Components\TextInput::make('seo_title')->maxLength(255),
            Forms\Components\Textarea::make('seo_description')->rows(2),
            Forms\Components\FileUpload::make('seo_image')
                ->disk(fn () => config('zep.media_disk', 'public'))
                ->directory('seo')
                ->image()
                ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp']),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('published_at', 'desc')
            ->columns([
                Tables\Columns\TextColumn::make('title')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('category.name'),
                Tables\Columns\TextColumn::make('author'),
                Tables\Columns\IconColumn::make('is_published')->boolean(),
                Tables\Columns\TextColumn::make('published_at')->dateTime(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListBlogPosts::route('/'),
            'create' => Pages\CreateBlogPost::route('/create'),
            'edit' => Pages\EditBlogPost::route('/{record}/edit'),
        ];
    }
}
