<?php

namespace App\Http\Resources\Api\V1;

use App\Support\MediaUrl;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Testimonial */
class TestimonialResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'client_name' => $this->client_name,
            'designation' => $this->designation,
            'testimonial' => $this->testimonial,
            'profile_image' => MediaUrl::resolve($this->profile_image),
            'related_project' => $this->whenLoaded('relatedProject', fn () => $this->relatedProject ? [
                'title' => $this->relatedProject->title,
                'slug' => $this->relatedProject->slug,
            ] : null),
        ];
    }
}
