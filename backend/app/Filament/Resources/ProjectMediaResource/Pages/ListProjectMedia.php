<?php

namespace App\Filament\Resources\ProjectMediaResource\Pages;

use App\Filament\Resources\ProjectMediaResource;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;

class ListProjectMedia extends ListRecords
{
    protected static string $resource = ProjectMediaResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}

