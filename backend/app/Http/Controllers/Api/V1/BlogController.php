<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\BlogCategoryResource;
use App\Http\Resources\Api\V1\BlogPostResource;
use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Support\MediaUrl;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class BlogController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $perPage = min(max((int) $request->integer('per_page', 12), 1), 50);

        $query = BlogPost::query()
            ->published()
            ->with('category')
            ->orderByDesc('published_at')
            ->orderByDesc('id');

        if ($category = trim((string) $request->query('category', ''))) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $category)->orWhere('name', $category));
        }

        if ($search = trim((string) $request->query('q', ''))) {
            $escaped = addcslashes($search, '%_');
            $query->where(function ($q) use ($escaped) {
                $q->where('title', 'like', "%{$escaped}%")
                    ->orWhere('excerpt', 'like', "%{$escaped}%");
            });
        }

        $paginator = $query->paginate($perPage);

        return response()->json([
            'data' => BlogPostResource::collection($paginator->items()),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }

    public function categories(): JsonResponse
    {
        $ttl = (int) config('zep.cache_ttl_seconds', 60);
        $cacheKey = 'zep_v'.MediaUrl::cacheVersion().'_blog_categories';

        $categories = Cache::remember($cacheKey, $ttl, fn () => BlogCategory::query()->orderBy('sort_order')->get());

        return response()->json([
            'data' => BlogCategoryResource::collection($categories),
            'meta' => ['count' => $categories->count()],
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $post = BlogPost::query()
            ->published()
            ->where('slug', $slug)
            ->with('category')
            ->firstOrFail();

        $related = BlogPost::query()
            ->published()
            ->where('id', '!=', $post->id)
            ->where('category_id', $post->category_id)
            ->with('category')
            ->orderByDesc('published_at')
            ->limit(2)
            ->get();

        return response()->json([
            'data' => new BlogPostResource($post),
            'meta' => [
                'related' => BlogPostResource::collection($related),
            ],
        ]);
    }
}
