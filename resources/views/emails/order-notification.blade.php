<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>New Order Request</title>
<style>
  body { margin:0; padding:0; background:#f5f0eb; font-family: Georgia, 'Times New Roman', serif; color:#1C0A00; }
  .wrap { max-width:600px; margin:40px auto; background:#fff; }
  .header { background:#1C0A00; padding:32px 40px; text-align:center; }
  .header h1 { margin:0; color:#FFE007; font-size:13px; letter-spacing:6px; text-transform:uppercase; font-weight:400; }
  .header p { margin:6px 0 0; color:#c8b89a; font-size:22px; letter-spacing:2px; font-weight:300; }
  .section { padding:32px 40px; border-bottom:1px solid #f0ebe4; }
  .section:last-child { border-bottom:none; }
  .label { font-size:10px; letter-spacing:4px; text-transform:uppercase; color:#a09080; margin:0 0 4px; font-family: Arial, sans-serif; }
  .value { font-size:15px; font-weight:400; color:#1C0A00; margin:0 0 18px; }
  .items-table { width:100%; border-collapse:collapse; margin-top:8px; }
  .items-table th { font-size:9px; letter-spacing:3px; text-transform:uppercase; color:#a09080; font-family: Arial, sans-serif; padding:8px 10px; border-bottom:2px solid #1C0A00; text-align:left; font-weight:400; }
  .items-table td { padding:12px 10px; border-bottom:1px solid #f0ebe4; font-size:14px; font-weight:300; }
  .items-table tr:last-child td { border-bottom:none; }
  .total-row { background:#f9f5f0; }
  .total-row td { font-size:16px; font-weight:600; color:#1C0A00; padding:14px 10px; }
  .footer { background:#1C0A00; padding:24px 40px; text-align:center; }
  .footer p { margin:0; color:#c8b89a; font-size:11px; letter-spacing:2px; font-family: Arial, sans-serif; }
  .badge { display:inline-block; background:#f9f5f0; border:1px solid #e8e0d6; color:#1C0A00; font-size:10px; letter-spacing:3px; text-transform:uppercase; padding:4px 12px; font-family: Arial, sans-serif; }
</style>
</head>
<body>
<div class="wrap">

  <div class="header">
    <h1>Anna Collections</h1>
    <p>New Order Request</p>
  </div>

  <div class="section">
    <p style="margin:0 0 6px; font-size:13px; color:#a09080; letter-spacing:2px; text-transform:uppercase; font-family:Arial,sans-serif;">Customer Details</p>
    <p class="label">Name</p>
    <p class="value">{{ $order['name'] }}</p>
    <p class="label">Email</p>
    <p class="value"><a href="mailto:{{ $order['email'] }}" style="color:#1C0A00;">{{ $order['email'] }}</a></p>
    <p class="label">Phone</p>
    <p class="value"><a href="tel:{{ $order['phone'] }}" style="color:#1C0A00;">{{ $order['phone'] }}</a></p>
    @if(!empty($order['address']))
    <p class="label">Delivery Address</p>
    <p class="value">{{ $order['address'] }}</p>
    @endif
  </div>

  <div class="section">
    <p style="margin:0 0 16px; font-size:13px; color:#a09080; letter-spacing:2px; text-transform:uppercase; font-family:Arial,sans-serif;">Order Items</p>
    <table class="items-table">
      <thead>
        <tr>
          <th>Design</th>
          <th>Qty</th>
          <th style="text-align:right;">Price</th>
        </tr>
      </thead>
      <tbody>
        @foreach($order['items'] as $item)
        <tr>
          <td style="padding:12px 10px; border-bottom:1px solid #f0ebe4; vertical-align:top;">
            <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              <tr>
                @if(!empty($item['image_path']))
                <td style="width:64px; padding-right:12px; vertical-align:top;">
                  @if(!empty($item['product_url']))
                  <a href="{{ $item['product_url'] }}">
                  @endif
                    <img src="{{ $message->embed(public_path($item['image_path'])) }}" alt="{{ $item['name'] }}"
                      style="width:64px; height:80px; object-fit:cover; display:block; border:1px solid #f0ebe4;" />
                  @if(!empty($item['product_url']))
                  </a>
                  @endif
                </td>
                @endif
                <td style="vertical-align:middle;">
                  @if(!empty($item['product_url']))
                  <a href="{{ $item['product_url'] }}" style="color:#1C0A00; text-decoration:none; font-size:14px; font-weight:400;">{{ $item['name'] }}</a>
                  @else
                  <span style="font-size:14px;">{{ $item['name'] }}</span>
                  @endif
                  @if(!empty($item['category']))
                  <br><span style="font-size:11px; color:#a09080; letter-spacing:2px; text-transform:uppercase; font-family:Arial,sans-serif;">{{ $item['category'] }}</span>
                  @endif
                </td>
              </tr>
            </table>
          </td>
          <td style="padding:12px 10px; border-bottom:1px solid #f0ebe4; vertical-align:middle; white-space:nowrap;">× {{ $item['quantity'] }}</td>
          <td style="padding:12px 10px; border-bottom:1px solid #f0ebe4; vertical-align:middle; text-align:right; white-space:nowrap;">TZS {{ number_format((float)$item['price'] * $item['quantity']) }}</td>
        </tr>
        @endforeach
      </tbody>
      <tfoot>
        <tr class="total-row">
          <td colspan="2">Subtotal</td>
          <td style="text-align:right;">TZS {{ number_format((float) str_replace(',', '', $order['subtotal'])) }}</td>
        </tr>
      </tfoot>
    </table>
    <p style="font-size:11px; color:#a09080; margin:12px 0 0; font-family:Arial,sans-serif;">Final price to be confirmed after consultation.</p>
  </div>

  @if(!empty($order['notes']))
  <div class="section">
    <p class="label">Customer Notes / Measurements</p>
    <p style="font-size:14px; font-weight:300; color:#3a2a1a; line-height:1.7; white-space:pre-line; margin:0;">{{ $order['notes'] }}</p>
  </div>
  @endif

  <div class="footer">
    <p>Reply to this email to contact the customer directly.</p>
    <p style="margin-top:8px; color:#6b5040;">annacollections.co.tz &nbsp;·&nbsp; Dar es Salaam, Tanzania</p>
  </div>

</div>
</body>
</html>
