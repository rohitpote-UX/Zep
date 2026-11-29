<?php

namespace App\Http\Resources\Api\V1;

use App\Support\MediaUrl;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Achievement */
class AchievementResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'achievement_value' => $this->achievement_value,
            'achievement_suffix' => $this->achievement_suffix,
            'achievement_year' => $this->achievement_year,
            'image' => MediaUrl::resolve($this->image),
            'is_verified' => (bool) $this->is_verified,
        ];
    }
}
