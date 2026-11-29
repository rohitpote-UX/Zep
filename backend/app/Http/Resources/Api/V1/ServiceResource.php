<?php

namespace App\Http\Resources\Api\V1;

use App\Support\MediaUrl;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Service */
class ServiceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'eyebrow' => $this->eyebrow,
            'description' => $this->description,
            'overview' => $this->overview,
            'deliverables' => $this->deliverables ?? [],
            'faqs' => $this->faqs ?? [],
            'image' => MediaUrl::resolve($this->image),
            'icon' => $this->icon,
            'sort_order' => $this->sort_order,
            'seo' => [
                'title' => $this->seo_title,
                'description' => $this->seo_description,
            ],
        ];
    }
}
