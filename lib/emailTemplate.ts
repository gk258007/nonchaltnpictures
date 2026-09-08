export interface TicketEmailData {
  name: string;
  email: string;
  contact: string;
  totalAttendees: number;
  totalAmount: number;
  paymentId: string;
  orderId: string;
}

export function generateTicketEmailHtml(data: TicketEmailData): string {
  const { name, totalAttendees, totalAmount, paymentId } = data;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Film Club Pass - Nonchalant Pictures</title>
</head>
<body style="background-color: #000000; color: #ffffff; font-family: 'Courier New', Courier, monospace; margin: 0; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #0d0d0d; border: 1px solid #262626; border-radius: 12px; padding: 32px; box-shadow: 0 10px 30px rgba(0,0,0,0.8);">
    
    <!-- Header -->
    <div style="text-align: center; border-bottom: 1px solid #262626; padding-bottom: 20px; margin-bottom: 24px;">
      <h1 style="color: #ffffff; font-size: 24px; font-weight: bold; letter-spacing: 3px; margin: 0; text-transform: uppercase;">
        NONCHALANT PICTURES FILM CLUB
      </h1>
      <p style="color: #a3a3a3; font-size: 13px; letter-spacing: 2px; margin-top: 6px; text-transform: uppercase;">
        CINEMA APPRECIATION & DISCUSSION FORUM
      </p>
    </div>

    <!-- Badge -->
    <div style="text-align: center; margin-bottom: 24px;">
      <span style="background-color: #064e3b; color: #34d399; font-size: 13px; font-weight: bold; padding: 6px 16px; border-radius: 20px; border: 1px solid #059669; text-transform: uppercase; letter-spacing: 1px;">
        ✓ FILM CLUB SESSION PASS CONFIRMED
      </span>
    </div>

    <p style="font-size: 15px; color: #e5e5e5; line-height: 1.6; margin-bottom: 20px;">
      Hello <strong>${name}</strong>,<br>
      Your membership pass for the upcoming <strong>Nonchalant Pictures Film Club</strong> session has been verified. We look forward to having you at our creative discussion roundtable and pilot preview.
    </p>

    <!-- Event Details Box -->
    <div style="background-color: #171717; border: 1px solid #333333; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
      <h3 style="color: #fbbf24; font-size: 15px; margin-top: 0; margin-bottom: 14px; text-transform: uppercase; letter-spacing: 1px;">
        🎬 SESSION PASS DETAILS
      </h3>
      <table style="width: 100%; border-collapse: collapse; color: #d4d4d4; font-size: 14px;">
        <tr>
          <td style="padding: 6px 0; font-weight: bold; color: #ffffff;">Session Topic:</td>
          <td style="padding: 6px 0; text-align: right; color: #ffffff;">LoveIsColdMinus (Pilot Preview & Roundtable)</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; font-weight: bold; color: #ffffff;">Date:</td>
          <td style="padding: 6px 0; text-align: right;">11 September</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; font-weight: bold; color: #ffffff;">Time:</td>
          <td style="padding: 6px 0; text-align: right;">2:00 PM – 3:00 PM</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; font-weight: bold; color: #ffffff;">Venue:</td>
          <td style="padding: 6px 0; text-align: right;">Sabha BLR</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; font-weight: bold; color: #ffffff;">Club Passes:</td>
          <td style="padding: 6px 0; text-align: right; font-weight: bold; color: #ffffff;">${totalAttendees} ${totalAttendees === 1 ? 'Person' : 'People'}</td>
        </tr>
        <tr style="border-top: 1px dashed #404040;">
          <td style="padding: 10px 0 4px 0; font-weight: bold; color: #ffffff;">Total Amount Paid:</td>
          <td style="padding: 10px 0 4px 0; text-align: right; font-weight: bold; color: #34d399; font-size: 16px;">₹${totalAmount}</td>
        </tr>
      </table>
    </div>

    <!-- Payment Reference -->
    <div style="background-color: #111111; border: 1px solid #262626; border-radius: 6px; padding: 12px 16px; margin-bottom: 24px; font-size: 12px; color: #737373;">
      <strong>Razorpay Payment ID:</strong><br>
      <span style="color: #a3a3a3; font-family: monospace;">${paymentId}</span>
    </div>

    <!-- Notice -->
    <p style="font-size: 12px; color: #888888; line-height: 1.5; margin-bottom: 20px; text-align: center;">
      📌 <em>Present this email or your Payment ID at Sabha BLR check-in.<br>Nonchalant Pictures Film Club is a private cinephile discussion collective and cultural forum. Passes are for Film Club membership and forum access.</em>
    </p>

    <!-- Footer -->
    <div style="border-top: 1px solid #262626; padding-top: 16px; text-align: center; font-size: 12px; color: #525252;">
      <p style="margin: 0;">Nonchalant Pictures Film Club © {new Date().getFullYear()}</p>
    </div>

  </div>
</body>
</html>
  `;
}
