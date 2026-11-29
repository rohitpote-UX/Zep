<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Achievement extends Model
{
    protected $fillable = [
        'title',
        'description',
        'achievement_value',
        'achievement_suffix',
        'achievement_year',
        'image',
        'is_verified',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_verified' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function scopeVerified(Builder $query): Builder
    {
        return $query->where('is_verified', true)->orderBy('sort_order');
    }
}
