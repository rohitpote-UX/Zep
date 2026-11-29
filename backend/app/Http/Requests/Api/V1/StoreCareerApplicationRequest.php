<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class StoreCareerApplicationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $maxKb = (int) config('zep.max_resume_size_kb', 5120);

        return [
            'job_opening_id' => ['nullable', 'integer', 'exists:job_openings,id'],
            'applicant_name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'string', 'email:rfc', 'max:180'],
            'phone' => ['required', 'string', 'regex:/^\+?[0-9\s\-().]{7,25}$/'],
            'position' => ['required', 'string', 'min:2', 'max:160'],
            'message' => ['nullable', 'string', 'max:3000'],
            'resume' => [
                'required',
                'file',
                'mimes:pdf,doc,docx',
                'mimetypes:application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                "max:{$maxKb}",
            ],
            'website_url' => ['nullable', 'max:0'],
        ];
    }
}
