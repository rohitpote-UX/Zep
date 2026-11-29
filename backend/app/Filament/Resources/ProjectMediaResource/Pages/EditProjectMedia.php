<?php

namespace App\Filament\Resources\ProjectMediaResource\Pages;

use App\Filament\Resources\ProjectMediaResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditProjectMedia extends EditRecord
{
    protected static string $resource = ProjectMediaResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }
}

