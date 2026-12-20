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
  <title>Final Details: Love Is Cold Minus Premiere - Nonchalant Pictures</title>
</head>
<body style="background-color: #000000; color: #ffffff; font-family: 'Courier New', Courier, monospace; margin: 0; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #0d0d0d; border: 1px solid #262626; border-radius: 12px; padding: 32px; box-shadow: 0 10px 30px rgba(0,0,0,0.8);">

    <!-- Header -->
    <div style="text-align: center; border-bottom: 1px solid #262626; padding-bottom: 20px; margin-bottom: 24px;">
      <h1 style="color: #ffffff; font-size: 24px; font-weight: bold; letter-spacing: 3px; margin: 0; text-transform: uppercase;">
        NONCHALANT PICTURES
      </h1>
      <p style="color: #a3a3a3; font-size: 13px; letter-spacing: 2px; margin-top: 6px; text-transform: uppercase;">
        MOVIE PREMIERE CONFIRMATION
      </p>
    </div>

    <p style="font-size: 15px; color: #e5e5e5; line-height: 1.6; margin-bottom: 20px;">
      Hi <strong style="color: #ffffff;">${name}</strong>,<br><br>
      We are officially one day away! We can’t wait to share <strong>Love Is Cold Minus</strong> with you tomorrow morning at Sabha BLR.
    </p>

    <!-- Event Details Box -->
    <div style="background-color: #171717; border: 1px solid #333333; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
      <h3 style="color: #fbbf24; font-size: 15px; margin-top: 0; margin-bottom: 14px; text-transform: uppercase; letter-spacing: 1px;">
        📍 EVENT DETAILS
      </h3>
      <table style="width: 100%; border-collapse: collapse; color: #d4d4d4; font-size: 14px;">
        <tr>
          <td style="padding: 6px 0; font-weight: bold; color: #ffffff;">Venue:</td>
          <td style="padding: 6px 0; text-align: right; color: #ffffff;">Sabha BLR (Slope Roof Building)</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; font-weight: bold; color: #ffffff;">Date:</td>
          <td style="padding: 6px 0; text-align: right;">Saturday, September 26, 2026</td>
        </tr>
        <tr>
          <td style="padding: 6px 0; font-weight: bold; color: #ffffff;">Entry:</td>
          <td style="padding: 6px 0; text-align: right;">State your name at entrance (Tally registration)</td>
        </tr>
      </table>
    </div>

    <!-- Schedule Box -->
    <div style="background-color: #171717; border: 1px solid #333333; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
      <h3 style="color: #fbbf24; font-size: 15px; margin-top: 0; margin-bottom: 14px; text-transform: uppercase; letter-spacing: 1px;">
        ⏰ EVENT SCHEDULE
      </h3>
      <div style="color: #d4d4d4; font-size: 14px; line-height: 1.8;">
        <div style="margin-bottom: 12px;">
          <strong style="color: #ffffff;">11:00 AM – 11:35 AM</strong> | Doors Open, Photoshoot & Networking<br>
          <span style="font-size: 12px; color: #a3a3a3;">Arrive early, grab a seat, and take photos at our official poster stand!</span>
        </div>
        <div style="margin-bottom: 12px;">
          <strong style="color: #ffffff;">11:35 AM – 12:05 PM</strong> | Love Is Cold Minus Screening<br>
          <span style="font-size: 12px; color: #a3a3a3;">Screening starts promptly at 11:35 AM.</span>
        </div>
        <div style="margin-bottom: 12px;">
          <strong style="color: #ffffff;">12:05 PM – 12:45 PM</strong> | Live Q&A<br>
          <span style="font-size: 12px; color: #a3a3a3;">A conversation with the cast and crew.</span>
        </div>
        <div>
          <strong style="color: #ffffff;">12:45 PM – 1:00 PM</strong> | Wrap-Up
        </div>
      </div>
    </div>

    <!-- Logistics Box -->
    <div style="background-color: #171717; border: 1px solid #333333; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
      <h3 style="color: #fbbf24; font-size: 15px; margin-top: 0; margin-bottom: 14px; text-transform: uppercase; letter-spacing: 1px;">
        🚗 LOGISTICS & LOCATION
      </h3>
      <p style="font-size: 14px; color: #d4d4d4; margin-bottom: 12px;">
        <strong>Google Maps Link:</strong><br>
        <a href="https://maps.app.goo.gl/VWTgh25vpRpXNTb36" style="color: #34d399; text-decoration: none; font-weight: bold;">https://maps.app.goo.gl/VWTgh25vpRpXNTb36</a>
      </p>
      <p style="font-size: 14px; color: #d4d4d4; margin: 0;">
        <strong>Parking:</strong> Limited parking available; we recommend taking a cab or ride-share for a smooth arrival.
      </p>
    </div>

    <p style="font-size: 14px; color: #e5e5e5; line-height: 1.6; margin-bottom: 24px; text-align: center;">
      If you have any last-minute questions, feel free to reply directly to this email. See you tomorrow morning!
    </p>

    <!-- Footer -->
    <div style="border-top: 1px solid #262626; padding-top: 16px; text-align: center; font-size: 12px; color: #525252;">
      <p style="margin: 0; color: #ffffff; font-weight: bold;">Warmly,</p>
      <p style="margin: 4px 0 0 0;">NonChalant Pictures</p>
      <p style="margin: 12px 0 0 0; font-size: 10px; color: #404040;">© {new Date().getFullYear()} NonChalant Pictures</p>
    </div>

  </div>
</body>
</html>
  `;
}
