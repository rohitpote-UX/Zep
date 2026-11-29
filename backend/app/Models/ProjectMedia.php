<?php

namespace App\Models;

use App\Support\MediaUrl;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProjectMedia extends Model
{
    public const TYPE_IMAGE = 'image';
    public const TYPE_VIDEO = 'video';

    protected $table = 'project_media';

    protected $fillable = [
        'project_id',
        'media_type',
        'gallery_category',
        'file_path',
        'video_url',
        'thumbnail_path',
        'alt_text',
        'caption',
        'is_cover',
        'show_in_gallery',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_cover' => 'boolean',
            'show_in_gallery' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function getResolvedUrlAttribute(): ?string
    {
        if ($this->media_type === self::TYPE_VIDEO && $this->video_url) {
            return $this->video_url;
        }

        return MediaUrl::resolve($this->file_path);
    }

    public function getResolvedThumbnailUrlAttribute(): ?string
    {
        return MediaUrl::resolve($this->thumbnail_path ?? $this->file_path);
    }
}
