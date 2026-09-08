import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { Resend } from "resend";
import { generateTicketEmailHtml } from "@/lib/emailTemplate";

const TICKET_PRICE = 99;

export async function POST(req: NextRequest) {
  try {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keySecret) {
      return NextResponse.json(
        { success: false, message: "Razorpay Key Secret missing on server." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      name,
      email,
      contact,
      plusOnes,
    } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { success: false, message: "Missing required payment verification parameters." },
        { status: 400 }
      );
    }

    // Verify HMAC-SHA256 signature
    const generatedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json(
        { success: false, message: "Payment verification failed: Signature mismatch." },
        { status: 400 }
      );
    }

    // Signature matches -> Payment is verified!
    const totalAttendees = 1 + (Number.isNaN(Number(plusOnes)) ? 0 : Math.max(0, Number(plusOnes)));
    const totalAmount = totalAttendees * TICKET_PRICE;

    // Send custom ticket invitation via Resend if RESEND_API_KEY is configured
    let emailSent = false;
    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey && !resendApiKey.includes("your_resend_api_key")) {
      try {
        const resend = new Resend(resendApiKey);
        const htmlContent = generateTicketEmailHtml({
          name: name || "Film Enthusiast",
          email: email || "",
          contact: contact || "",
          totalAttendees,
          totalAmount,
          paymentId: razorpay_payment_id,
          orderId: razorpay_order_id,
        });

        const emailResult = await resend.emails.send({
          from: "Nonchalant Pictures <onboarding@resend.dev>", // Replace with your verified domain once added in Resend
          to: [email],
          subject: "🎟️ Nonchalant Pictures Film Club Pass: LoveIsColdMinus Discussion (Sabha BLR)",
          html: htmlContent,
        });

        if (emailResult.data?.id) {
          emailSent = true;
          console.log("Resend ticket email sent successfully:", emailResult.data.id);
        } else {
          console.warn("Resend email response issue:", emailResult.error);
        }
      } catch (emailErr) {
        console.error("Failed to send Resend ticket email:", emailErr);
      }
    } else {
      console.log("Resend API key not configured yet. Skipping email delivery.");
    }

    return NextResponse.json({
      success: true,
      message: "Payment verified successfully.",
      payment_id: razorpay_payment_id,
      order_id: razorpay_order_id,
      email_sent: emailSent,
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Razorpay Verify Payment Error:", err);
    return NextResponse.json(
      { success: false, message: err?.message || "Failed to verify payment." },
      { status: 500 }
    );
  }
}
