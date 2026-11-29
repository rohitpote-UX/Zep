<?php

namespace App\Observers;

use App\Jobs\TriggerFrontendRevalidationJob;
use App\Models\Achievement;
use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Models\CompanySetting;
use App\Models\JobOpening;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\ProjectMedia;
use App\Models\ProjectProgress;
use App\Models\SeoSetting;
use App\Models\Service;
use App\Models\TeamMember;
use App\Models\Testimonial;
use App\Support\MediaUrl;
use Illuminate\Database\Eloquent\Model;

class ContentCacheObserver
{
    public function saved(Model $model): void
    {
        $this->invalidate($model);
    }

    public function deleted(Model $model): void
    {
        $this->invalidate($model);
    }

    public function restored(Model $model): void
    {
        $this->invalidate($model);
    }

    private function invalidate(Model $model): void
    {
        MediaUrl::bumpApiCache();

        $tags = match (true) {
            $model instanceof CompanySetting => ['company', 'seo'],
            $model instanceof Project,
            $model instanceof ProjectCategory,
            $model instanceof ProjectMedia,
            $model instanceof ProjectProgress => ['projects', 'gallery'],
            $model instanceof Service => ['services'],
            $model instanceof TeamMember => ['team'],
            $model instanceof Testimonial => ['testimonials'],
            $model instanceof Achievement => ['achievements'],
            $model instanceof BlogPost,
            $model instanceof BlogCategory => ['blog'],
            $model instanceof JobOpening => ['careers'],
            $model instanceof SeoSetting => ['seo'],
            default => ['zep-content'],
        };

        TriggerFrontendRevalidationJob::dispatch($tags);
    }
}
