<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Enquiry Received — Anna Collections</title>
<style>
  body { margin:0; padding:0; background:#f5f0eb; font-family: Georgia, 'Times New Roman', serif; color:#1C0A00; }
  .wrap { max-width:600px; margin:40px auto; background:#fff; }
  .header { background:#1C0A00; padding:40px; text-align:center; }
  .header h1 { margin:0 0 4px; color:#FFE007; font-size:12px; letter-spacing:6px; text-transform:uppercase; font-weight:400; }
  .header .script { margin:8px 0 0; color:#fff; font-size:28px; font-weight:300; letter-spacing:2px; }
  .hero { padding:36px 40px 28px; text-align:center; border-bottom:1px solid #f0ebe4; }
  .hero h2 { font-size:20px; font-weight:300; color:#1C0A00; margin:0 0 10px; }
  .hero p { font-size:14px; font-weight:300; color:#6b5040; line-height:1.8; margin:0; }
  .section { padding:28px 40px; border-bottom:1px solid #f0ebe4; }
  .label { font-size:10px; letter-spacing:4px; text-transform:uppercase; color:#a09080; margin:0 0 4px; font-family:Arial,sans-serif; }
  .message-box { background:#f9f5f0; padding:18px; font-size:13px; font-weight:300; color:#3a2a1a; line-height:1.8; white-space:pre-line; margin:0; border-left:3px solid #1C0A00; }
  .footer { background:#1C0A00; padding:28px 40px; text-align:center; }
  .footer p { margin:0; color:#c8b89a; font-size:11px; letter-spacing:2px; font-family:Arial,sans-serif; }
  .divider { width:40px; height:1px; background:#FFE007; margin:12px auto; }
</style>
</head>
<body>
<div class="wrap">
  <div class="header">
    <h1>Anna Collections</h1>
    <p class="script">Thank you, {{ $enquiry['name'] }}!</p>
  </div>
  <div class="hero">
    <h2>Your Enquiry Has Been Received</h2>
    <p>
      Anna will personally review your message about <strong>{{ $enquiry['product_name'] }}</strong>
      and get back to you shortly.
    </p>
  </div>

  @if(!empty($enquiry['image_path']))
  <div style="padding:28px 40px 0; text-align:center;">
    <p style="font-size:10px; letter-spacing:4px; text-transform:uppercase; color:#a09080; margin:0 0 12px; font-family:Arial,sans-serif;">The Design You Enquired About</p>
    @if(!empty($enquiry['product_url']))
    <a href="{{ $enquiry['product_url'] }}">
    @endif
      <img src="{{ $message->embed(public_path($enquiry['image_path'])) }}" alt="{{ $enquiry['product_name'] }}"
        style="width:160px; height:200px; object-fit:cover; display:inline-block; border:1px solid #e8e0d6;" />
    @if(!empty($enquiry['product_url']))
    </a>
    <br><a href="{{ $enquiry['product_url'] }}" style="font-size:10px; letter-spacing:3px; text-transform:uppercase; color:#1C0A00; font-family:Arial,sans-serif; margin-top:8px; display:inline-block;">View on website →</a>
    @endif
  </div>
  @endif

  <div class="section">
    <p class="label" style="margin-bottom:12px;">Your Message</p>
    <p class="message-box">{{ $enquiry['message'] }}</p>
  </div>
  <div style="padding:28px 40px; text-align:center;">
    <p style="font-size:13px; color:#6b5040; margin:0 0 4px;">You can also reach us directly at</p>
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
