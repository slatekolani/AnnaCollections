<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Appointment Request Received — Anna Collections</title>
<style>
  body { margin:0; padding:0; background:#f5f0eb; font-family: Georgia, 'Times New Roman', serif; color:#1C0A00; }
  .wrap { max-width:600px; margin:40px auto; background:#fff; }
  .header { background:#1C0A00; padding:40px; text-align:center; }
  .header h1 { margin:0 0 4px; color:#FFE007; font-size:12px; letter-spacing:6px; text-transform:uppercase; font-weight:400; }
  .header .script { margin:8px 0 0; color:#fff; font-size:28px; font-weight:300; letter-spacing:2px; }
  .hero { padding:36px 40px 28px; text-align:center; border-bottom:1px solid #f0ebe4; }
  .hero h2 { font-size:21px; font-weight:300; color:#1C0A00; margin:0 0 12px; }
  .hero p { font-size:14px; font-weight:300; color:#6b5040; line-height:1.8; margin:0; }
  .section { padding:28px 40px; border-bottom:1px solid #f0ebe4; }
  .label { font-size:10px; letter-spacing:4px; text-transform:uppercase; color:#a09080; margin:0 0 4px; font-family:Arial,sans-serif; }
  .value { font-size:14px; font-weight:300; color:#1C0A00; margin:0 0 14px; }
  .footer { background:#1C0A00; padding:28px 40px; text-align:center; }
  .footer p { margin:0; color:#c8b89a; font-size:11px; letter-spacing:2px; font-family:Arial,sans-serif; }
  .divider { width:40px; height:1px; background:#FFE007; margin:12px auto; }
</style>
</head>
<body>
<div class="wrap">
  <div class="header">
    <h1>Anna Collections</h1>
    <p class="script">We'll be in touch, {{ $appt['name'] }}!</p>
  </div>
  <div class="hero">
    <h2>Appointment Request Received</h2>
    <p>
      Thank you for reaching out. Anna will personally confirm your appointment
      and get back to you shortly to arrange the details.
    </p>
  </div>
  <div class="section">
    <p class="label" style="margin-bottom:16px;">Your Request Summary</p>
    <p class="label">Service</p>
    <p class="value">{{ $appt['service'] }}</p>
    @if(!empty($appt['date']))
    <p class="label">Preferred Date</p>
    <p class="value">{{ $appt['date'] }}</p>
    @endif
    @if(!empty($appt['message']))
    <p class="label">Your Message</p>
    <p style="font-size:14px; font-weight:300; color:#3a2a1a; line-height:1.7; white-space:pre-line; margin:0;">{{ $appt['message'] }}</p>
    @endif
  </div>
  <div style="padding:28px 40px; text-align:center;">
    <p style="font-size:13px; color:#6b5040; margin:0 0 4px;">Questions? Reach us at</p>
    <a href="mailto:info@annacollections.co.tz" style="color:#1C0A00; font-size:14px; font-weight:400;">info@annacollections.co.tz</a>
    <div class="divider"></div>
    <p style="font-size:11px; letter-spacing:3px; text-transform:uppercase; color:#a09080; font-family:Arial,sans-serif; margin:0;">Vaa · Pendeza · Furahi</p>
  </div>
  <div class="footer">
    <p>Anna Collections &nbsp;·&nbsp; Dar es Salaam, Tanzania</p>
    <p style="margin-top:6px; color:#6b5040;">annacollections.co.tz</p>
  </div>
</div>
</body>
</html>
