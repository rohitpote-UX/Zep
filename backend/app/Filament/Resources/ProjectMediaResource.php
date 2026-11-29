<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProjectMediaResource\Pages;
use App\Models\ProjectMedia;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class ProjectMediaResource extends Resource
{
    protected static ?string $model = ProjectMedia::class;

    protected static ?string $navigationIcon = 'heroicon-o-photo';

    protected static ?string $navigationGroup = 'Portfolio';

    protected static ?int $navigationSort = 3;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Select::make('project_id')
                ->relationship('project', 'title')
                ->required()
                ->searchable()
                ->preload(),
            Forms\Components\Select::make('media_type')
                ->options([
                    ProjectMedia::TYPE_IMAGE => 'Image',
                    ProjectMedia::TYPE_VIDEO => 'Video',
                ])
                ->default(ProjectMedia::TYPE_IMAGE)
                ->live()
                ->required(),
            Forms\Components\Select::make('gallery_category')
                ->options([
                    'completed_projects' => 'Completed Projects',
                    'ongoing_projects' => 'Ongoing Projects',
                    'construction_process' => 'Construction Process',
                    'architecture' => 'Architecture',
                    'interior' => 'Interior',
                    'video' => 'Video',
                ])
                ->default('architecture')
                ->required(),
            Forms\Components\FileUpload::make('file_path')
                ->label('File Upload')
                ->disk(fn () => config('zep.media_disk', 'public'))
                ->directory('projects/media')
                ->acceptedFileTypes(fn (Forms\Get $get) => $get('media_type') === ProjectMedia::TYPE_VIDEO
                    ? ['video/mp4', 'video/webm']
                    : ['image/jpeg', 'image/png', 'image/webp'])
                ->maxSize(fn (Forms\Get $get) => $get('media_type') === ProjectMedia::TYPE_VIDEO
                    ? (int) config('zep.max_video_size_kb', 51200)
                    : (int) config('zep.max_image_size_kb', 8192))
                ->imagePreviewHeight('180')
                ->columnSpanFull(),
            Forms\Components\TextInput::make('video_url')
                ->url()
                ->visible(fn (Forms\Get $get) => $get('media_type') === ProjectMedia::TYPE_VIDEO)
                ->maxLength(1000)
                ->columnSpanFull(),
            Forms\Components\TextInput::make('alt_text')->required()->maxLength(255),
            Forms\Components\TextInput::make('caption')->maxLength(255),
            Forms\Components\Toggle::make('is_cover'),
            Forms\Components\Toggle::make('show_in_gallery')->default(true),
            Forms\Components\TextInput::make('sort_order')->numeric()->default(0),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->reorderable('sort_order')
            ->defaultSort('sort_order')
            ->columns([
                Tables\Columns\ImageColumn::make('file_path')->disk(fn () => config('zep.media_disk', 'public'))->label('Preview'),
                Tables\Columns\TextColumn::make('project.title')->searchable(),
                Tables\Columns\TextColumn::make('media_type')->badge(),
                Tables\Columns\TextColumn::make('gallery_category')->badge(),
                Tables\Columns\IconColumn::make('is_cover')->boolean(),
                Tables\Columns\IconColumn::make('show_in_gallery')->boolean()->label('Gallery'),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListProjectMedia::route('/'),
            'create' => Pages\CreateProjectMedia::route('/create'),
            'edit' => Pages\EditProjectMedia::route('/{record}/edit'),
        ];
    }
}
