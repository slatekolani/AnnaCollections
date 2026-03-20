<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Order Received — Anna Collections</title>
<style>
  body { margin:0; padding:0; background:#f5f0eb; font-family: Georgia, 'Times New Roman', serif; color:#1C0A00; }
  .wrap { max-width:600px; margin:40px auto; background:#fff; }
  .header { background:#1C0A00; padding:40px; text-align:center; }
  .header h1 { margin:0 0 4px; color:#FFE007; font-size:12px; letter-spacing:6px; text-transform:uppercase; font-weight:400; }
  .header .script { margin:8px 0 0; color:#fff; font-size:32px; font-weight:300; letter-spacing:2px; }
  .hero { padding:40px 40px 32px; text-align:center; border-bottom:1px solid #f0ebe4; }
  .hero h2 { font-size:22px; font-weight:300; color:#1C0A00; margin:0 0 12px; }
  .hero p { font-size:14px; font-weight:300; color:#6b5040; line-height:1.8; margin:0; }
  .section { padding:28px 40px; border-bottom:1px solid #f0ebe4; }
  .label { font-size:10px; letter-spacing:4px; text-transform:uppercase; color:#a09080; margin:0 0 4px; font-family:Arial,sans-serif; }
  .items-table { width:100%; border-collapse:collapse; }
  .items-table th { font-size:9px; letter-spacing:3px; text-transform:uppercase; color:#a09080; font-family:Arial,sans-serif; padding:8px 0; border-bottom:2px solid #1C0A00; text-align:left; font-weight:400; }
  .items-table td { padding:12px 0; border-bottom:1px solid #f0ebe4; font-size:14px; font-weight:300; }
  .items-table tr:last-child td { border-bottom:none; }
  .steps { padding:28px 40px 32px; background:#f9f5f0; }
  .step { display:flex; gap:16px; margin-bottom:20px; }
  .step-num { width:28px; height:28px; background:#1C0A00; color:#FFE007; font-size:11px; line-height:28px; text-align:center; flex-shrink:0; font-family:Arial,sans-serif; font-weight:600; border-radius:50%; vertical-align:middle; }
  .step-text { padding-top:4px; }
  .step-text strong { font-size:13px; color:#1C0A00; font-weight:600; font-family:Arial,sans-serif; }
  .step-text p { font-size:13px; font-weight:300; color:#6b5040; margin:2px 0 0; }
  .footer { background:#1C0A00; padding:28px 40px; text-align:center; }
  .footer p { margin:0; color:#c8b89a; font-size:11px; letter-spacing:2px; font-family:Arial,sans-serif; }
  .divider { width:40px; height:1px; background:#FFE007; margin:12px auto; }
</style>
</head>
<body>
<div class="wrap">

  <div class="header">
    <h1>Anna Collections</h1>
    <p class="script">Thank You, {{ $order['name'] }}!</p>
  </div>

  <div class="hero">
    <h2>Your Order Has Been Received</h2>
    <p>
      Anna will personally review your selections and reach out within 24 hours
      to confirm details and pricing. Every piece is made with love, just for you.
    </p>
  </div>

  <div class="section">
    <p class="label" style="margin-bottom:16px;">Your Order Summary</p>
    <table class="items-table">
      <thead>
        <tr>
          <th>Design</th>
          <th style="text-align:right;">Total</th>
        </tr>
      </thead>
      <tbody>
        @foreach($order['items'] as $item)
        <tr>
          <td style="padding:12px 0; border-bottom:1px solid #f0ebe4; vertical-align:top;">
            <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              <tr>
                @if(!empty($item['image_path']))
                <td style="width:60px; padding-right:14px; vertical-align:top;">
                  @if(!empty($item['product_url']))
                  <a href="{{ $item['product_url'] }}">
                  @endif
                    <img src="{{ $message->embed(public_path($item['image_path'])) }}" alt="{{ $item['name'] }}"
                      style="width:60px; height:76px; object-fit:cover; display:block; border:1px solid #f0ebe4;" />
                  @if(!empty($item['product_url']))
                  </a>
                  @endif
                </td>
                @endif
                <td style="vertical-align:middle;">
                  @if(!empty($item['product_url']))
                  <a href="{{ $item['product_url'] }}" style="color:#1C0A00; text-decoration:none; font-size:14px; font-weight:400;">{{ $item['name'] }}</a>
                  @else
                  <span style="font-size:14px; font-weight:300;">{{ $item['name'] }}</span>
                  @endif
                  @if(!empty($item['category']))
                  <br><span style="font-size:11px; color:#a09080; font-family:Arial,sans-serif; letter-spacing:1px;">{{ $item['category'] }}</span>
                  @endif
                  <br><span style="font-size:12px; color:#a09080; font-family:Arial,sans-serif;">Qty: {{ $item['quantity'] }}</span>
                </td>
              </tr>
            </table>
          </td>
          <td style="padding:12px 0; border-bottom:1px solid #f0ebe4; text-align:right; vertical-align:middle; white-space:nowrap;">
            TZS {{ number_format((float)$item['price'] * $item['quantity']) }}
          </td>
        </tr>
        @endforeach
      </tbody>
      <tfoot>
        <tr>
          <td style="font-weight:600; font-size:15px; padding-top:14px; border-top:2px solid #1C0A00;">Estimated Subtotal</td>
          <td style="text-align:right; font-weight:600; font-size:15px; padding-top:14px; border-top:2px solid #1C0A00;">
            TZS {{ number_format((float) str_replace(',', '', $order['subtotal'])) }}
          </td>
        </tr>
      </tfoot>
    </table>
    <p style="font-size:11px; color:#a09080; margin:10px 0 0; font-family:Arial,sans-serif;">
      * Final price confirmed after consultation with Anna.
    </p>
  </div>

  <div class="steps">
    <p style="font-size:10px; letter-spacing:4px; text-transform:uppercase; color:#a09080; margin:0 0 20px; font-family:Arial,sans-serif;">What Happens Next</p>
    <div class="step">
      <div class="step-num">1</div>
      <div class="step-text">
        <strong>Confirmation Call</strong>
        <p>Anna will reach out via WhatsApp or phone to confirm your designs and measurements.</p>
      </div>
    </div>

    <div class="step">
      <div class="step-num">2</div>
      <div class="step-text" style="margin-bottom:0;">
        <strong>Crafting Your Piece</strong>
        <p>Every Annacollections creation is handcrafted. Delivery typically takes 7–14 days after final confirmation.</p>
      </div>
    </div>
  </div>

  <div style="padding:28px 40px; text-align:center;">
    <p style="font-size:13px; color:#6b5040; margin:0 0 4px;">Questions? Reach us at</p>
    <a href="mailto:info@annacollections.co.tz" style="color:#1C0A00; font-size:14px; font-weight:400;">info@annacollections.co.tz</a>
    <div class="divider"></div>
    <p style="font-size:11px; letter-spacing:3px; text-transform:uppercase; color:#a09080; font-family:Arial,sans-serif; margin:0;">
      Vaa · Pendeza · Furahi
    </p>
  </div>

  <div class="footer">
    <p>Anna Collections &nbsp;·&nbsp; Dar es Salaam, Tanzania</p>
    <p style="margin-top:6px; color:white;">annacollections.co.tz</p>
  </div>

</div>
</body>
</html>
