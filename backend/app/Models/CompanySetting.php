<?php

namespace App\Models;

use App\Support\MediaUrl;
use Illuminate\Database\Eloquent\Model;

class CompanySetting extends Model
{
    protected $fillable = [
        'company_name',
        'legal_name',
        'registration_number',
        'founded_year',
        'logo',
        'favicon',
        'tagline',
        'description',
        'about_content',
        'history_content',
        'vision',
        'mission',
        'hero_headline',
        'hero_subheadline',
        'hero_primary_cta',
        'hero_image',
        'hero_mobile_image',
        'hero_video',
        'intro_image',
        'studio_detail_image',
        'address',
        'city',
        'country',
        'postal_code',
        'phone',
        'whatsapp',
        'email',
        'studio_hours',
        'map_url',
        'map_embed_url',
        'social_links',
        'strengths',
        'certifications',
        'seo_title',
        'seo_description',
        'seo_image',
        'speculative_careers_enabled',
        'newsletter_enabled',
    ];

    protected function casts(): array
    {
        return [
            'social_links' => 'array',
            'strengths' => 'array',
            'certifications' => 'array',
            'speculative_careers_enabled' => 'boolean',
            'newsletter_enabled' => 'boolean',
        ];
    }

    public function mediaUrl(?string $path): ?string
    {
        return MediaUrl::resolve($path);
    }
}
