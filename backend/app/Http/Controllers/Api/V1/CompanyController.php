<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\CompanySettingResource;
use App\Http\Resources\Api\V1\SeoSettingResource;
use App\Models\CompanySetting;
use App\Models\SeoSetting;
use App\Support\MediaUrl;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;

class CompanyController extends Controller
{
    public function show(): JsonResponse
    {
        $ttl = (int) config('zep.cache_ttl_seconds', 60);
        $cacheKey = 'zep_v'.MediaUrl::cacheVersion().'_company';

        $company = Cache::remember($cacheKey, $ttl, fn () => CompanySetting::query()->first());

        if (!$company) {
            return response()->json([
                'data' => null,
                'meta' => ['configured' => false],
            ]);
        }

        return response()->json([
            'data' => new CompanySettingResource($company),
            'meta' => ['configured' => true],
        ]);
    }

    public function seo(): JsonResponse
    {
        $ttl = (int) config('zep.cache_ttl_seconds', 60);
        $cacheKey = 'zep_v'.MediaUrl::cacheVersion().'_seo';

        $settings = Cache::remember($cacheKey, $ttl, fn () => SeoSetting::query()->get());

        return response()->json([
            'data' => SeoSettingResource::collection($settings),
            'meta' => ['count' => $settings->count()],
        ]);
    }
}
