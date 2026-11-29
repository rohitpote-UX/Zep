<?php

namespace App\Http\Resources\Api\V1;

use App\Support\MediaUrl;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\CompanySetting */
class CompanySettingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'company_name' => $this->company_name,
            'legal_name' => $this->legal_name,
            'registration_number' => $this->registration_number,
            'founded_year' => $this->founded_year,
            'logo' => MediaUrl::resolve($this->logo),
            'favicon' => MediaUrl::resolve($this->favicon),
            'tagline' => $this->tagline,
            'description' => $this->description,
            'about_content' => $this->about_content,
            'history_content' => $this->history_content,
            'vision' => $this->vision,
            'mission' => $this->mission,
            'hero' => [
                'headline' => $this->hero_headline,
                'subheadline' => $this->hero_subheadline,
                'primary_cta' => $this->hero_primary_cta,
                'image' => MediaUrl::resolve($this->hero_image),
                'mobile_image' => MediaUrl::resolve($this->hero_mobile_image),
                'video' => MediaUrl::resolve($this->hero_video),
            ],
            'intro_image' => MediaUrl::resolve($this->intro_image),
            'studio_detail_image' => MediaUrl::resolve($this->studio_detail_image),
            'location' => [
                'address' => $this->address,
                'city' => $this->city,
                'country' => $this->country,
                'postal_code' => $this->postal_code,
                'map_url' => $this->map_url,
                'map_embed_url' => $this->map_embed_url,
            ],
            'contact' => [
                'phone' => $this->phone,
                'whatsapp' => $this->whatsapp,
                'email' => $this->email,
                'studio_hours' => $this->studio_hours,
            ],
            'social_links' => $this->social_links ?? [],
            'strengths' => $this->strengths ?? [],
            'certifications' => collect($this->certifications ?? [])
                ->filter(fn (array $item) => !empty($item['verified']))
                ->values()
                ->all(),
            'seo' => [
                'title' => $this->seo_title,
                'description' => $this->seo_description,
                'image' => MediaUrl::resolve($this->seo_image),
            ],
            'features' => [
                'speculative_careers_enabled' => (bool) $this->speculative_careers_enabled,
                'newsletter_enabled' => (bool) $this->newsletter_enabled,
            ],
        ];
    }
}
