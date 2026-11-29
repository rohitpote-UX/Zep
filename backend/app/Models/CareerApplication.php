<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CareerApplication extends Model
{
    public const STATUS_RECEIVED = 'received';
    public const STATUS_SHORTLISTED = 'shortlisted';
    public const STATUS_INTERVIEWING = 'interviewing';
    public const STATUS_ARCHIVED = 'archived';

    protected $fillable = [
        'reference_code',
        'job_opening_id',
        'applicant_name',
        'email',
        'phone',
        'position',
        'resume_path',
        'resume_original_name',
        'resume_mime_type',
        'message',
        'status',
    ];

    public function jobOpening(): BelongsTo
    {
        return $this->belongsTo(JobOpening::class, 'job_opening_id');
    }
}
