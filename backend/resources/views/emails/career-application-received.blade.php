<!DOCTYPE html>
<html lang="en">
<body style="font-family: Arial, sans-serif; color: #20211F; background: #F4F1EA; padding: 24px;">
  <div style="max-width: 640px; margin: 0 auto; background: #FFFFFF; padding: 28px; border: 1px solid #DDD6C9;">
    <p style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #997C59;">
      ZEP Construction &middot; Career Application
    </p>
    <h1 style="font-size: 22px; margin: 8px 0 20px;">Reference: {{ $application->reference_code }}</h1>
    <p style="font-size: 14px;"><strong>Applicant:</strong> {{ $application->applicant_name }} ({{ $application->email }}, {{ $application->phone }})</p>
    <p style="font-size: 14px;"><strong>Position:</strong> {{ $application->position }}</p>
    <p style="font-size: 14px;"><strong>Attachment:</strong> {{ $application->resume_original_name }} (download privately via Filament Admin)</p>
    @if ($application->message)
      <div style="margin-top: 16px; padding-top: 14px; border-top: 1px solid #DDD6C9;">
        <p style="line-height: 1.6; white-space: pre-wrap;">{{ $application->message }}</p>
      </div>
    @endif
  </div>
</body>
</html>
