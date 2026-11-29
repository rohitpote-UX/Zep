<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class StoreEnquiryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'phone' => ['required', 'string', 'regex:/^\+?[0-9\s\-().]{7,25}$/'],
            'email' => ['required', 'string', 'email:rfc', 'max:180'],
            'interested_service' => ['required', 'string', 'min:2', 'max:120'],
            'project_location' => ['required', 'string', 'min:2', 'max:160'],
            'message' => ['required', 'string', 'min:20', 'max:3000'],
            'source_page' => ['nullable', 'string', 'max:255'],
            'consent' => ['required', 'accepted'],
            'website_url' => ['nullable', 'max:0'], // Honeypot anti-spam trap
        ];
    }

    public function messages(): array
    {
        return [
            'phone.regex' => 'Please enter a valid telephone number including country or area code.',
            'consent.accepted' => 'Consent is required before submitting an enquiry.',
            'website_url.max' => 'Invalid automated submission detected.',
        ];
    }
}
