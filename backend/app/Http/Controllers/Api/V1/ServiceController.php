<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\ServiceResource;
use App\Models\Service;
use App\Support\MediaUrl;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;

class ServiceController extends Controller
{
    public function index(): JsonResponse
    {
        $ttl = (int) config('zep.cache_ttl_seconds', 60);
        $cacheKey = 'zep_v'.MediaUrl::cacheVersion().'_services';

        $services = Cache::remember($cacheKey, $ttl, fn () => Service::query()->published()->get());

        return response()->json([
            'data' => ServiceResource::collection($services),
            'meta' => ['count' => $services->count()],
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $service = Service::query()
            ->published()
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json([
            'data' => new ServiceResource($service),
            'meta' => [],
        ]);
    }
}
