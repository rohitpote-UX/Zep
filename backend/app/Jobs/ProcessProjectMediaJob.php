<?php

namespace App\Jobs;

use App\Models\ProjectMedia;
use App\Services\ImageOptimizerService;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class ProcessProjectMediaJob implements ShouldQueue
{
    use Queueable;

    public function __construct(public readonly int $mediaId)
    {
    }

    public function handle(ImageOptimizerService $optimizer): void
    {
        $media = ProjectMedia::query()->find($this->mediaId);
        if (!$media || $media->media_type !== ProjectMedia::TYPE_IMAGE || !$media->file_path) {
            return;
        }

        if ($media->thumbnail_path) {
            return;
        }

        $thumbPath = $optimizer->generateThumbnail($media->file_path);
        if ($thumbPath) {
            $media->updateQuietly(['thumbnail_path' => $thumbPath]);
        }
    }
}
