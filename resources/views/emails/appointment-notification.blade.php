<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>New Appointment Request</title>
<style>
  body { margin:0; padding:0; background:#f5f0eb; font-family: Georgia, 'Times New Roman', serif; color:#1C0A00; }
  .wrap { max-width:600px; margin:40px auto; background:#fff; }
  .header { background:#1C0A00; padding:32px 40px; text-align:center; }
  .header h1 { margin:0; color:#FFE007; font-size:13px; letter-spacing:6px; text-transform:uppercase; font-weight:400; }
  .header p { margin:6px 0 0; color:#c8b89a; font-size:22px; letter-spacing:2px; font-weight:300; }
  .section { padding:32px 40px; border-bottom:1px solid #f0ebe4; }
  .section:last-child { border-bottom:none; }
  .label { font-size:10px; letter-spacing:4px; text-transform:uppercase; color:#a09080; margin:0 0 4px; font-family:Arial,sans-serif; }
  .value { font-size:15px; font-weight:400; color:#1C0A00; margin:0 0 18px; }
  .footer { background:#1C0A00; padding:24px 40px; text-align:center; }
  .footer p { margin:0; color:#c8b89a; font-size:11px; letter-spacing:2px; font-family:Arial,sans-serif; }
</style>
</head>
<body>
<div class="wrap">
  <div class="header">
    <h1>Anna Collections</h1>
    <p>New Appointment Request</p>
  </div>
  <div class="section">
    <p class="label">Name</p>
    <p class="value">{{ $appt['name'] }}</p>
    <p class="label">Email</p>
    <p class="value"><a href="mailto:{{ $appt['email'] }}" style="color:#1C0A00;">{{ $appt['email'] }}</a></p>
    @if(!empty($appt['phone']))
    <p class="label">Phone</p>
    <p class="value"><a href="tel:{{ $appt['phone'] }}" style="color:#1C0A00;">{{ $appt['phone'] }}</a></p>
    @endif
    <p class="label">Service Requested</p>
    <p class="value">{{ $appt['service'] }}</p>
    @if(!empty($appt['date']))
    <p class="label">Preferred Date</p>
    <p class="value">{{ $appt['date'] }}</p>
    @endif
    @if(!empty($appt['message']))
    <p class="label">Message</p>
    <p style="font-size:14px; font-weight:300; color:#3a2a1a; line-height:1.7; white-space:pre-line; margin:0;">{{ $appt['message'] }}</p>
    @endif
  </div>
  <div class="footer">
    <p>Reply to this email to contact the customer directly.</p>
    <p style="margin-top:8px; color:#6b5040;">annacollections.co.tz &nbsp;·&nbsp; Dar es Salaam, Tanzania</p>
  </div>
</div>
</body>
</html>
