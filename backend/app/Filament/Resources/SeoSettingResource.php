<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SeoSettingResource\Pages;
use App\Models\SeoSetting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class SeoSettingResource extends Resource
{
    protected static ?string $model = SeoSetting::class;

    protected static ?string $navigationIcon = 'heroicon-o-globe-alt';

    protected static ?string $navigationGroup = 'Company & Brand';

    protected static ?int $navigationSort = 6;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Select::make('page_key')
                ->options([
                    'home' => 'Home (/)',
                    'about' => 'About (/about)',
                    'projects' => 'Projects (/projects)',
                    'services' => 'Services (/services)',
                    'gallery' => 'Gallery (/gallery)',
                    'blog' => 'Blog (/blog)',
                    'contact' => 'Contact (/contact)',
                    'careers' => 'Careers (/careers)',
                    'privacy-policy' => 'Privacy Policy',
                    'terms' => 'Terms & Conditions',
                ])
                ->required()
                ->unique(ignoreRecord: true),
            Forms\Components\TextInput::make('meta_title')->required()->maxLength(255),
            Forms\Components\Textarea::make('meta_description')->rows(3)->columnSpanFull(),
            Forms\Components\TextInput::make('canonical_path')->maxLength(255),
            Forms\Components\TextInput::make('robots')->default('index,follow')->maxLength(64),
            Forms\Components\FileUpload::make('og_image')
                ->disk(fn () => config('zep.media_disk', 'public'))
                ->directory('seo')
                ->image()
                ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
                ->maxSize((int) config('zep.max_image_size_kb', 8192)),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('page_key')->badge()->sortable(),
                Tables\Columns\TextColumn::make('meta_title')->searchable(),
                Tables\Columns\TextColumn::make('robots'),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListSeoSettings::route('/'),
            'create' => Pages\CreateSeoSetting::route('/create'),
            'edit' => Pages\EditSeoSetting::route('/{record}/edit'),
        ];
    }
}
