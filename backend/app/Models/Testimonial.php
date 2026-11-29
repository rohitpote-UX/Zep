<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Testimonial extends Model
{
    protected $fillable = [
        'client_name',
        'designation',
        'testimonial',
        'related_project_id',
        'profile_image',
        'is_approved',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_approved' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function relatedProject(): BelongsTo
    {
        return $this->belongsTo(Project::class, 'related_project_id');
    }

    public function scopeApproved(Builder $query): Builder
    {
        return $query->where('is_approved', true)->orderBy('sort_order');
    }
}
