<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\ProjectMedia */
class GalleryItemResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'media_type' => $this->media_type,
            'gallery_category' => $this->gallery_category,
            'url' => $this->resolved_url,
            'thumbnail_url' => $this->resolved_thumbnail_url,
            'alt' => $this->alt_text,
            'caption' => $this->caption,
            'project' => $this->whenLoaded('project', fn () => $this->project ? [
                'title' => $this->project->title,
                'slug' => $this->project->slug,
                'status' => $this->project->status,
            ] : null),
        ];
    }
}
