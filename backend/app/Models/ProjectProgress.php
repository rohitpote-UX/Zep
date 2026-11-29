<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProjectProgress extends Model
{
    protected $table = 'project_progress';

    protected $fillable = [
        'project_id',
        'stage_name',
        'description',
        'progress_percentage',
        'is_progress_approved',
        'update_date',
        'media_id',
        'is_published',
    ];

    protected function casts(): array
    {
        return [
            'progress_percentage' => 'integer',
            'is_progress_approved' => 'boolean',
            'update_date' => 'date',
            'is_published' => 'boolean',
        ];
    }

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class, 'project_id');
    }

    public function media(): BelongsTo
    {
        return $this->belongsTo(ProjectMedia::class, 'media_id');
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('is_published', true);
    }
}
