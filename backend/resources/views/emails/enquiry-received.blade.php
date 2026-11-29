<!DOCTYPE html>
<html lang="en">
<body style="font-family: Arial, sans-serif; color: #20211F; background: #F4F1EA; padding: 24px;">
  <div style="max-width: 640px; margin: 0 auto; background: #FFFFFF; padding: 28px; border: 1px solid #DDD6C9;">
    <p style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #997C59;">
      New ZEP Construction Website Enquiry &middot; {{ $enquiry->reference_code }}
    </p>
    <h1 style="font-size: 20px; margin: 8px 0 20px;">Enquiry Details</h1>
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <tr><td style="padding: 6px 0; color: #777A73;">Name</td><td style="padding: 6px 0;"><strong>{{ $enquiry->name }}</strong></td></tr>
      <tr><td style="padding: 6px 0; color: #777A73;">Phone</td><td style="padding: 6px 0;">{{ $enquiry->phone }}</td></tr>
      <tr><td style="padding: 6px 0; color: #777A73;">Email</td><td style="padding: 6px 0;">{{ $enquiry->email }}</td></tr>
      <tr><td style="padding: 6px 0; color: #777A73;">Service</td><td style="padding: 6px 0;">{{ $enquiry->interested_service }}</td></tr>
      <tr><td style="padding: 6px 0; color: #777A73;">Location</td><td style="padding: 6px 0;">{{ $enquiry->project_location }}</td></tr>
      <tr><td style="padding: 6px 0; color: #777A73;">Source</td><td style="padding: 6px 0;">{{ $enquiry->source_page ?? 'Website Contact Form' }}</td></tr>
    </table>
    <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #DDD6C9;">
      <p style="font-size: 12px; text-transform: uppercase; color: #777A73;">Message</p>
      <p style="line-height: 1.6; white-space: pre-wrap;">{{ $enquiry->message }}</p>
    </div>
    <div style="margin-top: 20px; padding-top: 14px; border-top: 1px solid #DDD6C9; font-size: 12px; color: #575952;">
      <p style="margin: 0;">Assigned Follow-Up Desk: 7057897434 / 9763799777</p>
    </div>
  </div>
</body>
</html>
