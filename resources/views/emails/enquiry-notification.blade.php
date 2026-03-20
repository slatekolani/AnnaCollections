<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>New Enquiry</title>
<style>
  body { margin:0; padding:0; background:#f5f0eb; font-family: Georgia, 'Times New Roman', serif; color:#1C0A00; }
  .wrap { max-width:600px; margin:40px auto; background:#fff; }
  .header { background:#1C0A00; padding:32px 40px; text-align:center; }
  .header h1 { margin:0; color:#FFE007; font-size:13px; letter-spacing:6px; text-transform:uppercase; font-weight:400; }
  .header p { margin:6px 0 0; color:#c8b89a; font-size:22px; letter-spacing:2px; font-weight:300; }
  .product-banner { background:#f9f5f0; padding:20px 40px; border-bottom:2px solid #1C0A00; }
  .product-banner p { margin:0; font-size:10px; letter-spacing:4px; text-transform:uppercase; color:#a09080; font-family:Arial,sans-serif; }
  .product-banner h2 { margin:4px 0 0; font-size:20px; font-weight:300; color:#1C0A00; }
  .section { padding:28px 40px; border-bottom:1px solid #f0ebe4; }
  .label { font-size:10px; letter-spacing:4px; text-transform:uppercase; color:#a09080; margin:0 0 4px; font-family:Arial,sans-serif; }
  .value { font-size:15px; font-weight:400; color:#1C0A00; margin:0 0 18px; }
  .message-box { background:#f9f5f0; padding:20px; font-size:14px; font-weight:300; color:#3a2a1a; line-height:1.8; white-space:pre-line; margin:0; border-left:3px solid #1C0A00; }
  .footer { background:#1C0A00; padding:24px 40px; text-align:center; }
  .footer p { margin:0; color:#c8b89a; font-size:11px; letter-spacing:2px; font-family:Arial,sans-serif; }
</style>
</head>
<body>
<div class="wrap">
  <div class="header">
    <h1>Anna Collections</h1>
    <p>New Design Enquiry</p>
  </div>
  <div class="product-banner">
    @if(!empty($enquiry['image_path']))
    <table cellpadding="0" cellspacing="0" style="border-collapse:collapse; width:100%;">
      <tr>
        <td style="width:90px; padding-right:20px; vertical-align:middle;">
          @if(!empty($enquiry['product_url']))
          <a href="{{ $enquiry['product_url'] }}">
          @endif
            <img src="{{ $message->embed(public_path($enquiry['image_path'])) }}" alt="{{ $enquiry['product_name'] }}"
              style="width:90px; height:114px; object-fit:cover; display:block; border:2px solid #1C0A00;" />
          @if(!empty($enquiry['product_url']))
          </a>
          @endif
        </td>
        <td style="vertical-align:middle;">
          <p style="margin:0 0 4px; font-size:10px; letter-spacing:4px; text-transform:uppercase; color:#a09080; font-family:Arial,sans-serif;">Enquiry about</p>
          <h2 style="margin:0 0 8px; font-size:20px; font-weight:300; color:#1C0A00;">{{ $enquiry['product_name'] }}</h2>
          @if(!empty($enquiry['product_url']))
          <a href="{{ $enquiry['product_url'] }}" style="font-size:10px; letter-spacing:3px; text-transform:uppercase; color:#1C0A00; font-family:Arial,sans-serif; text-decoration:underline;">View on website →</a>
          @endif
        </td>
      </tr>
    </table>
    @else
    <p style="margin:0 0 4px; font-size:10px; letter-spacing:4px; text-transform:uppercase; color:#a09080; font-family:Arial,sans-serif;">Enquiry about</p>
    <h2 style="margin:4px 0 0; font-size:20px; font-weight:300; color:#1C0A00; border-bottom:none;">{{ $enquiry['product_name'] }}</h2>
    @if(!empty($enquiry['product_url']))
    <a href="{{ $enquiry['product_url'] }}" style="font-size:10px; letter-spacing:3px; text-transform:uppercase; color:#1C0A00; font-family:Arial,sans-serif; margin-top:6px; display:inline-block;">View on website →</a>
    @endif
    @endif
  </div>
  <div class="section">
    <p class="label">Customer Name</p>
    <p class="value">{{ $enquiry['name'] }}</p>
    <p class="label">Email</p>
    <p class="value"><a href="mailto:{{ $enquiry['email'] }}" style="color:#1C0A00;">{{ $enquiry['email'] }}</a></p>
    @if(!empty($enquiry['phone']))
    <p class="label">Phone / WhatsApp</p>
    <p class="value"><a href="tel:{{ $enquiry['phone'] }}" style="color:#1C0A00;">{{ $enquiry['phone'] }}</a></p>
    @endif
  </div>
  <div class="section">
    <p class="label" style="margin-bottom:12px;">Their Message</p>
    <p class="message-box">{{ $enquiry['message'] }}</p>
  </div>
  <div class="footer">
    <p>Reply directly to this email to respond to the customer.</p>
    <p style="margin-top:8px; color:#6b5040;">annacollections.co.tz &nbsp;·&nbsp; Dar es Salaam, Tanzania</p>
  </div>
</div>
</body>
</html>
