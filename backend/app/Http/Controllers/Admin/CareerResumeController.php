<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CareerApplication;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class CareerResumeController extends Controller
{
    public function download(CareerApplication $application): StreamedResponse
    {
        Gate::authorize('downloadResume', $application);

        $disk = (string) config('zep.private_disk', 'local');
        if (!Storage::disk($disk)->exists($application->resume_path)) {
            abort(404, 'Resume file not found in private storage.');
        }

        $safeDownloadName = preg_replace('/[^A-Za-z0-9._-]/', '_', $application->resume_original_name) ?: 'resume.pdf';

        return Storage::disk($disk)->download($application->resume_path, $safeDownloadName, [
            'Content-Type' => $application->resume_mime_type,
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}
