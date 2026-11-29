<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Project extends Model
{
    use SoftDeletes;

    public const STATUS_COMPLETED = 'completed';
    public const STATUS_ONGOING = 'ongoing';
    public const STATUS_UPCOMING = 'upcoming';

    protected $fillable = [
        'title',
        'slug',
        'category_id',
        'location',
        'description',
        'overview',
        'challenges',
        'execution_approach',
        'status',
        'completion_year',
        'start_date',
        'completion_date',
        'built_up_area',
        'scope_of_work',
        'architect',
        'construction_stage',
        'client_name',
        'client_name_approved',
        'project_order',
        'is_featured',
        'is_published',
        'seo_title',
        'seo_description',
    ];

    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'completion_date' => 'date',
            'client_name_approved' => 'boolean',
            'project_order' => 'integer',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(ProjectCategory::class, 'category_id');
    }

    public function media(): HasMany
    {
        return $this->hasMany(ProjectMedia::class, 'project_id')->orderBy('sort_order');
    }

    public function progressUpdates(): HasMany
    {
        return $this->hasMany(ProjectProgress::class, 'project_id')->orderByDesc('update_date')->orderByDesc('id');
    }

    public function testimonials(): HasMany
    {
        return $this->hasMany(Testimonial::class, 'related_project_id');
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('is_published', true);
    }

    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    public function getCoverMediaAttribute(): ?ProjectMedia
    {
        return $this->media->firstWhere('is_cover', true)
            ?? $this->media->firstWhere('media_type', 'image');
    }
}
