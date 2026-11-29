<?php

namespace App\Support;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;

final class MediaUrl
{
    public static function resolve(?string $path): ?string
    {
        if ($path === null || trim($path) === '') {
            return null;
        }

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://') || str_starts_with($path, '/')) {
            return $path;
        }

        $disk = (string) config('zep.media_disk', 'public');

        return Storage::disk($disk)->url($path);
    }

    public static function cacheVersion(): int
    {
        return (int) Cache::rememberForever('zep_api_cache_version', static fn () => 1);
    }

    public static function bumpApiCache(): void
    {
        $next = self::cacheVersion() + 1;
        Cache::forever('zep_api_cache_version', $next);
    }
}
