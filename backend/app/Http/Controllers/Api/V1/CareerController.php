<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\StoreCareerApplicationRequest;
use App\Http\Resources\Api\V1\JobOpeningResource;
use App\Mail\CareerApplicationReceivedMail;
use App\Models\CareerApplication;
use App\Models\CompanySetting;
use App\Models\JobOpening;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Throwable;

class CareerController extends Controller
{
    public function index(): JsonResponse
    {
        $openings = JobOpening::query()->active()->get();
        $speculative = (bool) (CompanySetting::query()->value('speculative_careers_enabled') ?? false);

        return response()->json([
            'data' => JobOpeningResource::collection($openings),
            'meta' => [
                'count' => $openings->count(),
                'speculative_applications_enabled' => $speculative,
            ],
        ]);
    }

    public function storeApplication(StoreCareerApplicationRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $speculativeEnabled = (bool) (CompanySetting::query()->value('speculative_careers_enabled') ?? false);

        if (!empty($validated['job_opening_id'])) {
            $opening = JobOpening::query()
                ->where('id', $validated['job_opening_id'])
                ->where('is_active', true)
                ->first();

            if (!$opening) {
                return response()->json([
                    'message' => 'The selected position is no longer active.',
                    'code' => 'POSITION_CLOSED',
                ], 422);
            }
        } elseif (!$speculativeEnabled) {
            return response()->json([
                'message' => 'Speculative career applications are not currently enabled.',
                'code' => 'APPLICATIONS_DISABLED',
            ], 403);
        }

        $file = $request->file('resume');
        $privateDisk = (string) config('zep.private_disk', 'local');
        $extension = strtolower($file->guessExtension() ?: $file->getClientOriginalExtension() ?: 'pdf');
        $storedName = sprintf('%s.%s', Str::uuid()->toString(), $extension);
        $directory = sprintf('resumes/applications/%s/%s', now()->format('Y'), now()->format('m'));
        $storedPath = $file->storeAs($directory, $storedName, ['disk' => $privateDisk]);

        if ($storedPath === false) {
            return response()->json([
                'message' => 'Failed to store uploaded resume securely.',
                'code' => 'STORAGE_ERROR',
            ], 500);
        }

        $referenceCode = sprintf('ZEP-APP-%s-%s', now()->format('Y'), strtoupper(Str::random(6)));

        $application = CareerApplication::query()->create([
            'reference_code' => $referenceCode,
            'job_opening_id' => $validated['job_opening_id'] ?? null,
            'applicant_name' => trim($validated['applicant_name']),
            'email' => strtolower(trim($validated['email'])),
            'phone' => trim($validated['phone']),
            'position' => trim($validated['position']),
            'resume_path' => $storedPath,
            'resume_original_name' => $file->getClientOriginalName(),
            'resume_mime_type' => $file->getMimeType() ?: 'application/pdf',
            'message' => isset($validated['message']) ? trim($validated['message']) : null,
            'status' => CareerApplication::STATUS_RECEIVED,
        ]);

        $recipient = config('zep.careers_recipient')
            ?: CompanySetting::query()->value('email');

        if (is_string($recipient) && filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
            try {
                Mail::to($recipient)->send(new CareerApplicationReceivedMail($application));
            } catch (Throwable $e) {
                Log::error('Failed to send career application email.', [
                    'reference' => $application->reference_code,
                    'error' => $e->getMessage(),
                ]);
            }
        }

        return response()->json([
            'message' => 'Your application has been recorded securely.',
            'data' => [
                'reference_code' => $application->reference_code,
                'status' => $application->status,
            ],
        ], 201);
    }
}
