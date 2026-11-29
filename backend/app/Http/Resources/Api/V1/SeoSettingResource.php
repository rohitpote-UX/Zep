<?php

namespace App\Http\Resources\Api\V1;

use App\Support\MediaUrl;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\SeoSetting */
class SeoSettingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'page_key' => $this->page_key,
            'meta_title' => $this->meta_title,
            'meta_description' => $this->meta_description,
            'og_image' => MediaUrl::resolve($this->og_image),
            'robots' => $this->robots,
            'canonical_path' => $this->canonical_path,
        ];
    }
}
