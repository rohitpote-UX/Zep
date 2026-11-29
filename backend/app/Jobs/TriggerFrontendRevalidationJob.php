<?php

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

class TriggerFrontendRevalidationJob implements ShouldQueue
{
    use Queueable;

    /**
     * @param list<string> $tags
     */
    public function __construct(public readonly array $tags = [])
    {
    }

    public function handle(): void
    {
        $url = config('zep.frontend_revalidate_url');
        $secret = config('zep.frontend_revalidate_secret');

        if (!is_string($url) || trim($url) === '' || !is_string($secret) || trim($secret) === '') {
            return;
        }

        try {
            Http::timeout(5)
                ->withHeaders(['x-zep-revalidate-secret' => $secret])
                ->post($url, ['tags' => $this->tags]);
        } catch (Throwable $e) {
            Log::warning('Frontend revalidation request failed.', ['error' => $e->getMessage()]);
        }
    }
}
