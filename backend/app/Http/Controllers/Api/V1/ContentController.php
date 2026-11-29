<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\AchievementResource;
use App\Http\Resources\Api\V1\GalleryItemResource;
use App\Http\Resources\Api\V1\TeamMemberResource;
use App\Http\Resources\Api\V1\TestimonialResource;
use App\Models\Achievement;
use App\Models\ProjectMedia;
use App\Models\TeamMember;
use App\Models\Testimonial;
use App\Support\MediaUrl;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class ContentController extends Controller
{
    public function team(): JsonResponse
    {
        $ttl = (int) config('zep.cache_ttl_seconds', 60);
        $cacheKey = 'zep_v'.MediaUrl::cacheVersion().'_team';

        $members = Cache::remember($cacheKey, $ttl, fn () => TeamMember::query()->published()->get());

        return response()->json([
            'data' => TeamMemberResource::collection($members),
            'meta' => ['count' => $members->count()],
        ]);
    }

    public function testimonials(): JsonResponse
    {
        $ttl = (int) config('zep.cache_ttl_seconds', 60);
        $cacheKey = 'zep_v'.MediaUrl::cacheVersion().'_testimonials';

        $testimonials = Cache::remember($cacheKey, $ttl, function () {
            return Testimonial::query()
                ->approved()
                ->with('relatedProject:id,title,slug')
                ->get();
        });

        return response()->json([
            'data' => TestimonialResource::collection($testimonials),
            'meta' => ['count' => $testimonials->count()],
        ]);
    }

    public function achievements(): JsonResponse
    {
        $ttl = (int) config('zep.cache_ttl_seconds', 60);
        $cacheKey = 'zep_v'.MediaUrl::cacheVersion().'_achievements';

        $achievements = Cache::remember($cacheKey, $ttl, fn () => Achievement::query()->verified()->get());

        return response()->json([
            'data' => AchievementResource::collection($achievements),
            'meta' => ['count' => $achievements->count()],
        ]);
    }

    public function gallery(Request $request): JsonResponse
    {
        $perPage = min(max((int) $request->integer('per_page', 24), 1), 60);

        $query = ProjectMedia::query()
            ->where('show_in_gallery', true)
            ->whereHas('project', fn ($q) => $q->where('is_published', true))
            ->with('project:id,title,slug,status')
            ->orderBy('sort_order')
            ->orderByDesc('id');

        if ($category = trim((string) $request->query('category', ''))) {
            $normalized = strtolower(str_replace(' ', '_', $category));
            if ($normalized !== 'all') {
                if ($normalized === 'video') {
                    $query->where('media_type', ProjectMedia::TYPE_VIDEO);
                } else {
                    $query->where('gallery_category', $normalized);
                }
            }
        }

        $paginator = $query->paginate($perPage);

        return response()->json([
            'data' => GalleryItemResource::collection($paginator->items()),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }
}
