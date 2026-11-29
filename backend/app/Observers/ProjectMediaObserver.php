<?php

namespace App\Observers;

use App\Jobs\ProcessProjectMediaJob;
use App\Models\ProjectMedia;

class ProjectMediaObserver
{
    public function saved(ProjectMedia $media): void
    {
        if ($media->media_type === ProjectMedia::TYPE_IMAGE && $media->file_path && !$media->thumbnail_path) {
            ProcessProjectMediaJob::dispatch($media->id);
        }
    }
}
