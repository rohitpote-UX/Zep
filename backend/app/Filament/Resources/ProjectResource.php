<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProjectResource\Pages;
use App\Filament\Resources\ProjectResource\RelationManagers\MediaRelationManager;
use App\Filament\Resources\ProjectResource\RelationManagers\ProgressRelationManager;
use App\Models\Project;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Support\Str;

class ProjectResource extends Resource
{
    protected static ?string $model = Project::class;

    protected static ?string $navigationIcon = 'heroicon-o-building-library';

    protected static ?string $navigationGroup = 'Portfolio';

    protected static ?int $navigationSort = 1;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Tabs::make('Project')->tabs([
                Forms\Components\Tabs\Tab::make('General & Status')->schema([
                    Forms\Components\TextInput::make('title')
                        ->required()
                        ->live(onBlur: true)
                        ->afterStateUpdated(fn (Forms\Set $set, ?string $state) => $set('slug', Str::slug((string) $state)))
                        ->maxLength(255),
                    Forms\Components\TextInput::make('slug')
                        ->required()
                        ->unique(ignoreRecord: true)
                        ->maxLength(255),
                    Forms\Components\Select::make('category_id')
                        ->relationship('category', 'name')
                        ->required()
                        ->searchable()
                        ->preload(),
                    Forms\Components\Select::make('status')
                        ->options([
                            Project::STATUS_COMPLETED => 'Completed',
                            Project::STATUS_ONGOING => 'Ongoing',
                            Project::STATUS_UPCOMING => 'Upcoming',
                        ])
                        ->required()
                        ->default(Project::STATUS_ONGOING),
                    Forms\Components\TextInput::make('location')->required()->maxLength(255),
                    Forms\Components\TextInput::make('completion_year')->maxLength(16),
                    Forms\Components\Textarea::make('description')->required()->rows(3)->columnSpanFull(),
                    Forms\Components\RichEditor::make('overview')->columnSpanFull(),
                ])->columns(2),

                Forms\Components\Tabs\Tab::make('Specifications & Execution')->schema([
                    Forms\Components\DatePicker::make('start_date'),
                    Forms\Components\DatePicker::make('completion_date'),
                    Forms\Components\TextInput::make('built_up_area')->maxLength(120),
                    Forms\Components\TextInput::make('scope_of_work')->maxLength(255),
                    Forms\Components\TextInput::make('architect')->maxLength(255),
                    Forms\Components\TextInput::make('construction_stage')->maxLength(255),
                    Forms\Components\TextInput::make('client_name')->maxLength(255),
                    Forms\Components\Toggle::make('client_name_approved')
                        ->label('Client Name Approved for Public Display'),
                    Forms\Components\Textarea::make('challenges')->rows(3)->columnSpanFull(),
                    Forms\Components\Textarea::make('execution_approach')->rows(4)->columnSpanFull(),
                ])->columns(2),

                Forms\Components\Tabs\Tab::make('Publishing & SEO')->schema([
                    Forms\Components\Toggle::make('is_published')->label('Published')->default(false),
                    Forms\Components\Toggle::make('is_featured')->label('Featured on Homepage')->default(false),
                    Forms\Components\TextInput::make('project_order')->numeric()->default(0),
                    Forms\Components\TextInput::make('seo_title')->maxLength(255),
                    Forms\Components\Textarea::make('seo_description')->rows(3)->columnSpanFull(),
                ])->columns(2),
            ])->columnSpanFull(),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->reorderable('project_order')
            ->defaultSort('project_order')
            ->columns([
                Tables\Columns\TextColumn::make('title')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('category.name')->label('Category')->sortable(),
                Tables\Columns\TextColumn::make('status')->badge()->color(fn (string $state): string => match ($state) {
                    Project::STATUS_COMPLETED => 'success',
                    Project::STATUS_ONGOING => 'warning',
                    default => 'gray',
                }),
                Tables\Columns\TextColumn::make('location')->searchable(),
                Tables\Columns\IconColumn::make('is_featured')->boolean()->label('Featured'),
                Tables\Columns\IconColumn::make('is_published')->boolean()->label('Published'),
                Tables\Columns\TextColumn::make('project_order')->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('status')->options([
                    Project::STATUS_COMPLETED => 'Completed',
                    Project::STATUS_ONGOING => 'Ongoing',
                    Project::STATUS_UPCOMING => 'Upcoming',
                ]),
                Tables\Filters\SelectFilter::make('category')->relationship('category', 'name'),
                Tables\Filters\TrashedFilter::make(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
                Tables\Actions\RestoreAction::make(),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            MediaRelationManager::class,
            ProgressRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListProjects::route('/'),
            'create' => Pages\CreateProject::route('/create'),
            'edit' => Pages\EditProject::route('/{record}/edit'),
        ];
    }
}
