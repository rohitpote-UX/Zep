<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Project */
class ProjectDetailResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $cover = $this->cover_media;
        $publishedProgress = $this->progressUpdates->where('is_published', true)->values();
        $latestProgress = $publishedProgress->first();

        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'status' => $this->status,
            'location' => $this->location,
            'category' => $this->category?->name,
            'category_slug' => $this->category?->slug,
            'description' => $this->description,
            'overview' => $this->overview,
            'challenges' => $this->challenges,
            'execution_approach' => $this->execution_approach,
            'completion_year' => $this->completion_year,
            'start_date' => $this->start_date?->toDateString(),
            'completion_date' => $this->completion_date?->toDateString(),
            'built_up_area' => $this->built_up_area,
            'scope_of_work' => $this->scope_of_work,
            'architect' => $this->architect,
            'construction_stage' => $latestProgress?->stage_name ?? $this->construction_stage,
            'progress_percentage' => ($latestProgress && $latestProgress->is_progress_approved)
                ? $latestProgress->progress_percentage
                : null,
            'last_update_date' => $latestProgress?->update_date?->toDateString(),
            'client_name' => $this->client_name_approved ? $this->client_name : null,
            'is_featured' => (bool) $this->is_featured,
            'cover_image' => $cover ? [
                'url' => $cover->resolved_url,
                'thumbnail_url' => $cover->resolved_thumbnail_url,
                'alt' => $cover->alt_text,
            ] : null,
            'media' => ProjectMediaResource::collection($this->media),
            'progress_updates' => ProjectProgressResource::collection($publishedProgress),
            'seo' => [
                'title' => $this->seo_title,
                'description' => $this->seo_description,
            ],
        ];
    }
}
