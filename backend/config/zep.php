<?php

return [
    'media_disk' => env('ZEP_MEDIA_DISK', 'public'),
    'private_disk' => env('ZEP_PRIVATE_DISK', 'local'),
    'enquiry_recipient' => env('ZEP_ENQUIRY_EMAIL'),
    'careers_recipient' => env('ZEP_CAREERS_EMAIL', env('ZEP_ENQUIRY_EMAIL')),
    // Verified phone numbers kept on record for manual follow-up; automated messaging requires provider credentials.
    'notification_phones' => [
        '+917057897434',
        '+919763799777',
    ],
    'whatsapp_provider' => env('ZEP_WHATSAPP_PROVIDER'),
    'sms_provider' => env('ZEP_SMS_PROVIDER'),
    'frontend_url' => env('FRONTEND_URL', 'http://localhost:3000'),
    'frontend_revalidate_url' => env('FRONTEND_REVALIDATE_URL'),
    'frontend_revalidate_secret' => env('FRONTEND_REVALIDATE_SECRET'),
    'cache_ttl_seconds' => (int) env('ZEP_API_CACHE_TTL', 60),
    'max_image_size_kb' => (int) env('ZEP_MAX_IMAGE_SIZE_KB', 8192),
    'max_video_size_kb' => (int) env('ZEP_MAX_VIDEO_SIZE_KB', 51200),
    'max_resume_size_kb' => (int) env('ZEP_MAX_RESUME_SIZE_KB', 5120),
];
