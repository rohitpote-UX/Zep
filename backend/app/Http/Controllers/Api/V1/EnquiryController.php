<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\StoreEnquiryRequest;
use App\Mail\EnquiryReceivedMail;
use App\Models\CompanySetting;
use App\Models\Enquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Throwable;

class EnquiryController extends Controller
{
    public function store(StoreEnquiryRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $submissionHash = hash('sha256', implode('|', [
            strtolower(trim($validated['email'])),
            strtolower(trim($validated['interested_service'])),
            trim($validated['message']),
        ]));

        $recentDuplicate = Enquiry::query()
            ->where('submission_hash', $submissionHash)
            ->where('created_at', '>=', now()->subMinutes(10))
            ->first();

        if ($recentDuplicate) {
            return response()->json([
                'message' => 'A matching enquiry was already received recently.',
                'code' => 'DUPLICATE_ENQUIRY',
                'data' => [
                    'reference_code' => $recentDuplicate->reference_code,
                ],
            ], 409);
        }

        $referenceCode = sprintf('ZEP-ENQ-%s-%s', now()->format('Y'), strtoupper(Str::random(6)));

        $enquiry = Enquiry::query()->create([
            'reference_code' => $referenceCode,
            'name' => trim($validated['name']),
            'phone' => trim($validated['phone']),
            'email' => strtolower(trim($validated['email'])),
            'interested_service' => trim($validated['interested_service']),
            'project_location' => trim($validated['project_location']),
            'message' => trim($validated['message']),
            'source_page' => $validated['source_page'] ?? '/contact',
            'consent_given' => true,
            'submission_hash' => $submissionHash,
            'ip_address' => $request->ip(),
            'status' => Enquiry::STATUS_NEW,
        ]);

        $recipient = config('zep.enquiry_recipient')
            ?: CompanySetting::query()->value('email');
        $emailSent = false;

        if (is_string($recipient) && filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
            try {
                Mail::to($recipient)->send(new EnquiryReceivedMail($enquiry));
                $emailSent = true;
            } catch (Throwable $e) {
                Log::error('Failed to send enquiry notification email.', [
                    'reference' => $enquiry->reference_code,
                    'error' => $e->getMessage(),
                ]);
            }
        }

        // No WhatsApp Business / SMS API credentials are configured yet; keep enquiry logged cleanly for manual follow-up.
        if (! $emailSent) {
            Log::info('Enquiry persisted for manual team follow-up (email recipient or messaging API not configured).', [
                'reference' => $enquiry->reference_code,
                'follow_up_phones' => config('zep.notification_phones', []),
            ]);
        }

        return response()->json([
            'message' => 'Your enquiry has been received and logged.',
            'data' => [
                'reference_code' => $enquiry->reference_code,
                'status' => $enquiry->status,
            ],
        ], 201);
    }
}
