<?php

namespace App\Providers;

use App\Models\Achievement;
use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Models\CareerApplication;
use App\Models\CompanySetting;
use App\Models\Enquiry;
use App\Models\JobOpening;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\ProjectMedia;
use App\Models\ProjectProgress;
use App\Models\SeoSetting;
use App\Models\Service;
use App\Models\TeamMember;
use App\Models\Testimonial;
use App\Observers\ContentCacheObserver;
use App\Observers\ProjectMediaObserver;
use App\Policies\BaseEditorialPolicy;
use App\Policies\CareerApplicationPolicy;
use App\Policies\CompanySettingPolicy;
use App\Policies\EnquiryPolicy;
use App\Policies\ProjectPolicy;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        // Register role-based policies
        Gate::policy(CompanySetting::class, CompanySettingPolicy::class);
        Gate::policy(Project::class, ProjectPolicy::class);
        Gate::policy(Enquiry::class, EnquiryPolicy::class);
        Gate::policy(CareerApplication::class, CareerApplicationPolicy::class);

        foreach ([
            ProjectCategory::class,
            ProjectMedia::class,
            ProjectProgress::class,
            Service::class,
            TeamMember::class,
            Testimonial::class,
            Achievement::class,
            BlogCategory::class,
            BlogPost::class,
            JobOpening::class,
            SeoSetting::class,
        ] as $editorialModel) {
            Gate::policy($editorialModel, BaseEditorialPolicy::class);
        }

        // Observe model mutations for cache invalidation and media thumbnail generation
        foreach ([
            CompanySetting::class,
            Project::class,
            ProjectCategory::class,
            ProjectMedia::class,
            ProjectProgress::class,
            Service::class,
            TeamMember::class,
            Testimonial::class,
            Achievement::class,
            BlogCategory::class,
            BlogPost::class,
            JobOpening::class,
            SeoSetting::class,
        ] as $observedModel) {
            $observedModel::observe(ContentCacheObserver::class);
        }

        ProjectMedia::observe(ProjectMediaObserver::class);

        // Configure explicit API rate limits
        RateLimiter::for('api-public', function (Request $request) {
            return Limit::perMinute(120)->by($request->ip());
        });

        RateLimiter::for('enquiries', function (Request $request) {
            return Limit::perMinute(5)->by($request->ip());
        });

        RateLimiter::for('applications', function (Request $request) {
            return Limit::perMinute(3)->by($request->ip());
        });
    }
}
