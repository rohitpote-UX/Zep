<?php

namespace App\Filament\Resources;

use App\Filament\Resources\CompanySettingResource\Pages;
use App\Models\CompanySetting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class CompanySettingResource extends Resource
{
    protected static ?string $model = CompanySetting::class;

    protected static ?string $navigationIcon = 'heroicon-o-building-office-2';

    protected static ?string $navigationGroup = 'Company & Brand';

    protected static ?int $navigationSort = 1;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Tabs::make('Settings')->tabs([
                Forms\Components\Tabs\Tab::make('Identity & Hero')->schema([
                    Forms\Components\TextInput::make('company_name')->required()->maxLength(255),
                    Forms\Components\TextInput::make('legal_name')->maxLength(255),
                    Forms\Components\TextInput::make('registration_number')->maxLength(255),
                    Forms\Components\TextInput::make('founded_year')->maxLength(24),
                    Forms\Components\TextInput::make('tagline')->maxLength(255)->columnSpanFull(),
                    Forms\Components\Textarea::make('description')->rows(3)->columnSpanFull(),
                    Forms\Components\FileUpload::make('logo')
                        ->disk(fn () => config('zep.media_disk', 'public'))
                        ->directory('company')
                        ->acceptedFileTypes(['image/png', 'image/jpeg', 'image/webp'])
                        ->maxSize((int) config('zep.max_image_size_kb', 8192)),
                    Forms\Components\FileUpload::make('favicon')
                        ->disk(fn () => config('zep.media_disk', 'public'))
                        ->directory('company')
                        ->acceptedFileTypes(['image/png', 'image/webp', 'image/x-icon'])
                        ->maxSize(1024),
                    Forms\Components\TextInput::make('hero_headline')->maxLength(255),
                    Forms\Components\TextInput::make('hero_subheadline')->maxLength(255),
                    Forms\Components\TextInput::make('hero_primary_cta')->maxLength(120),
                    Forms\Components\FileUpload::make('hero_image')
                        ->disk(fn () => config('zep.media_disk', 'public'))
                        ->directory('hero')
                        ->image()
                        ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
                        ->maxSize((int) config('zep.max_image_size_kb', 8192)),
                    Forms\Components\FileUpload::make('hero_mobile_image')
                        ->disk(fn () => config('zep.media_disk', 'public'))
                        ->directory('hero')
                        ->image()
                        ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
                        ->maxSize((int) config('zep.max_image_size_kb', 8192)),
                    Forms\Components\FileUpload::make('hero_video')
                        ->disk(fn () => config('zep.media_disk', 'public'))
                        ->directory('hero/videos')
                        ->acceptedFileTypes(['video/mp4', 'video/webm'])
                        ->maxSize((int) config('zep.max_video_size_kb', 51200)),
                ])->columns(2),

                Forms\Components\Tabs\Tab::make('About & Philosophy')->schema([
                    Forms\Components\RichEditor::make('about_content')->columnSpanFull(),
                    Forms\Components\Textarea::make('history_content')->rows(4)->columnSpanFull(),
                    Forms\Components\Textarea::make('vision')->rows(3)->columnSpanFull(),
                    Forms\Components\Textarea::make('mission')->rows(3)->columnSpanFull(),
                    Forms\Components\FileUpload::make('intro_image')
                        ->disk(fn () => config('zep.media_disk', 'public'))
                        ->directory('company')
                        ->image()
                        ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp']),
                    Forms\Components\FileUpload::make('studio_detail_image')
                        ->disk(fn () => config('zep.media_disk', 'public'))
                        ->directory('company')
                        ->image()
                        ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp']),
                    Forms\Components\Repeater::make('strengths')
                        ->schema([
                            Forms\Components\TextInput::make('title')->required(),
                            Forms\Components\Textarea::make('description')->rows(2)->required(),
                        ])
                        ->columnSpanFull(),
                    Forms\Components\Repeater::make('certifications')
                        ->schema([
                            Forms\Components\TextInput::make('title')->required(),
                            Forms\Components\TextInput::make('issuer')->required(),
                            Forms\Components\TextInput::make('identifier'),
                            Forms\Components\Toggle::make('verified')->default(false),
                        ])
                        ->columnSpanFull(),
                ])->columns(2),

                Forms\Components\Tabs\Tab::make('Contact & Channels')->schema([
                    Forms\Components\TextInput::make('address')->maxLength(255),
                    Forms\Components\TextInput::make('city')->maxLength(120),
                    Forms\Components\TextInput::make('country')->maxLength(120),
                    Forms\Components\TextInput::make('postal_code')->maxLength(32),
                    Forms\Components\TextInput::make('phone')->maxLength(64),
                    Forms\Components\TextInput::make('whatsapp')->maxLength(64),
                    Forms\Components\TextInput::make('email')->email()->maxLength(255),
                    Forms\Components\TextInput::make('studio_hours')->maxLength(255),
                    Forms\Components\TextInput::make('map_url')->url()->maxLength(1000),
                    Forms\Components\TextInput::make('map_embed_url')->url()->maxLength(1000),
                    Forms\Components\Repeater::make('social_links')
                        ->schema([
                            Forms\Components\TextInput::make('label')->required(),
                            Forms\Components\TextInput::make('handle'),
                            Forms\Components\TextInput::make('href')->url()->required(),
                        ])
                        ->columns(3)
                        ->columnSpanFull(),
                ])->columns(2),

                Forms\Components\Tabs\Tab::make('SEO & Feature Toggles')->schema([
                    Forms\Components\TextInput::make('seo_title')->maxLength(255),
                    Forms\Components\Textarea::make('seo_description')->rows(3),
                    Forms\Components\FileUpload::make('seo_image')
                        ->disk(fn () => config('zep.media_disk', 'public'))
                        ->directory('seo')
                        ->image()
                        ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp']),
                    Forms\Components\Toggle::make('speculative_careers_enabled')
                        ->label('Allow Speculative Career Applications'),
                    Forms\Components\Toggle::make('newsletter_enabled')
                        ->label('Newsletter Collection Approved'),
                ]),
            ])->columnSpanFull(),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('company_name')->label('Company'),
                Tables\Columns\TextColumn::make('city'),
                Tables\Columns\TextColumn::make('country'),
                Tables\Columns\TextColumn::make('email'),
                Tables\Columns\TextColumn::make('updated_at')->dateTime(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListCompanySettings::route('/'),
            'create' => Pages\CreateCompanySetting::route('/create'),
            'edit' => Pages\EditCompanySetting::route('/{record}/edit'),
        ];
    }
}
