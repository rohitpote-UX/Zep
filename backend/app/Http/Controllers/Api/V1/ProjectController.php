<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\ProjectCategoryResource;
use App\Http\Resources\Api\V1\ProjectDetailResource;
use App\Http\Resources\Api\V1\ProjectSummaryResource;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Support\MediaUrl;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class ProjectController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $perPage = min(max((int) $request->integer('per_page', 12), 1), 50);

        $query = Project::query()
            ->published()
            ->with(['category', 'media', 'progressUpdates' => fn ($q) => $q->where('is_published', true)->latest('update_date')]);

        if ($category = trim((string) $request->query('category', ''))) {
            $query->whereHas('category', function ($q) use ($category) {
                $q->where('slug', $category)->orWhere('name', $category);
            });
        }

        if ($status = strtolower(trim((string) $request->query('status', '')))) {
            if (in_array($status, [Project::STATUS_COMPLETED, Project::STATUS_ONGOING, Project::STATUS_UPCOMING], true)) {
                $query->where('status', $status);
            }
        }

        if ($location = trim((string) $request->query('location', ''))) {
            $query->where('location', 'like', '%'.addcslashes($location, '%_').'%');
        }

        if ($year = trim((string) $request->query('year', ''))) {
            $query->where('completion_year', $year);
        }

        if ($search = trim((string) $request->query('q', ''))) {
            $escaped = addcslashes($search, '%_');
            $query->where(function ($q) use ($escaped) {
                $q->where('title', 'like', "%{$escaped}%")
                    ->orWhere('description', 'like', "%{$escaped}%")
                    ->orWhere('location', 'like', "%{$escaped}%");
            });
        }

        $sort = $request->query('sort', 'order');
        match ($sort) {
            'latest' => $query->orderByDesc('completion_year')->orderByDesc('id'),
            'oldest' => $query->orderBy('completion_year')->orderBy('id'),
            default => $query->orderBy('project_order')->orderByDesc('id'),
        };

        $paginator = $query->paginate($perPage);

        return response()->json([
            'data' => ProjectSummaryResource::collection($paginator->items()),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
        ]);
    }

    public function featured(): JsonResponse
    {
        $ttl = (int) config('zep.cache_ttl_seconds', 60);
        $cacheKey = 'zep_v'.MediaUrl::cacheVersion().'_projects_featured';

        $projects = Cache::remember($cacheKey, $ttl, function () {
            return Project::query()
                ->published()
                ->featured()
                ->with(['category', 'media', 'progressUpdates' => fn ($q) => $q->where('is_published', true)])
                ->orderBy('project_order')
                ->limit(6)
                ->get();
        });

        return response()->json([
            'data' => ProjectSummaryResource::collection($projects),
            'meta' => ['count' => $projects->count()],
        ]);
    }

    public function categories(): JsonResponse
    {
        $ttl = (int) config('zep.cache_ttl_seconds', 60);
        $cacheKey = 'zep_v'.MediaUrl::cacheVersion().'_project_categories';

        $categories = Cache::remember($cacheKey, $ttl, fn () => ProjectCategory::query()->orderBy('sort_order')->get());

        return response()->json([
            'data' => ProjectCategoryResource::collection($categories),
            'meta' => ['count' => $categories->count()],
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $project = Project::query()
            ->published()
            ->where('slug', $slug)
            ->with([
                'category',
                'media',
                'progressUpdates' => fn ($q) => $q->where('is_published', true)->with('media')->latest('update_date'),
            ])
            ->firstOrFail();

        $related = Project::query()
            ->published()
            ->where('id', '!=', $project->id)
            ->where('category_id', $project->category_id)
            ->with(['category', 'media'])
            ->orderBy('project_order')
            ->limit(2)
            ->get();

        return response()->json([
            'data' => new ProjectDetailResource($project),
            'meta' => [
                'related' => ProjectSummaryResource::collection($related),
            ],
        ]);
    }
}
