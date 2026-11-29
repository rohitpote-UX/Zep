<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\ProjectProgress */
class ProjectProgressResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'stage_name' => $this->stage_name,
            'description' => $this->description,
            'is_progress_approved' => (bool) $this->is_progress_approved,
            // Progress percentage is withheld unless explicitly approved by company admin
            'progress_percentage' => $this->is_progress_approved ? $this->progress_percentage : null,
            'update_date' => $this->update_date?->toDateString(),
            'media' => $this->whenLoaded('media', fn () => $this->media ? new ProjectMediaResource($this->media) : null),
        ];
    }
}
