<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Project */
class ProjectSummaryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $cover = $this->cover_media;
        $latestProgress = $this->whenLoaded('progressUpdates', function () {
            return $this->progressUpdates->firstWhere('is_published', true);
        });

        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'status' => $this->status,
            'location' => $this->location,
            'category' => $this->whenLoaded('category', fn () => $this->category?->name),
            'category_slug' => $this->whenLoaded('category', fn () => $this->category?->slug),
            'completion_year' => $this->completion_year,
            'built_up_area' => $this->built_up_area,
            'construction_stage' => $latestProgress?->stage_name ?? $this->construction_stage,
            'progress_percentage' => ($latestProgress && $latestProgress->is_progress_approved)
                ? $latestProgress->progress_percentage
                : null,
            'last_update_date' => $latestProgress?->update_date?->toDateString(),
            'description' => $this->description,
            'is_featured' => (bool) $this->is_featured,
            'cover_image' => $cover ? [
                'url' => $cover->resolved_url,
                'thumbnail_url' => $cover->resolved_thumbnail_url,
                'alt' => $cover->alt_text,
            ] : null,
        ];
    }
}
