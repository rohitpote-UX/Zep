<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Enquiry extends Model
{
    public const STATUS_NEW = 'new';
    public const STATUS_IN_REVIEW = 'in_review';
    public const STATUS_CONTACTED = 'contacted';
    public const STATUS_ARCHIVED = 'archived';

    protected $fillable = [
        'reference_code',
        'name',
        'phone',
        'email',
        'interested_service',
        'project_location',
        'message',
        'source_page',
        'consent_given',
        'submission_hash',
        'ip_address',
        'status',
        'admin_notes',
    ];

    protected function casts(): array
    {
        return [
            'consent_given' => 'boolean',
        ];
    }
}
