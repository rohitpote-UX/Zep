<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class TeamMember extends Model
{
    protected $fillable = [
        'name',
        'designation',
        'biography',
        'profile_image',
        'is_owner',
        'display_order',
        'is_published',
    ];

    protected function casts(): array
    {
        return [
            'is_owner' => 'boolean',
            'display_order' => 'integer',
            'is_published' => 'boolean',
        ];
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('is_published', true)->orderBy('display_order');
    }
}
