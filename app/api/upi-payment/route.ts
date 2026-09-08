import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, contact, utrNumber, amount, tier } = body;

    console.log("📥 UPI Membership Registration Received:", {
      name,
      email,
      contact,
      utrNumber,
      amount,
      tier,
      receivedAt: new Date().toISOString(),
    });

    // Optional email notification if Resend API key is present
    if (process.env.RESEND_API_KEY && email) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({
          from: "Nonchalant Pictures <onboarding@resend.dev>",
          to: email,
          subject: "Film Club Membership Confirmed - Nonchalant Pictures",
          html: `
            <div style="background-color: #000; color: #fff; font-family: monospace; padding: 24px; border-radius: 8px;">
              <h1 style="color: #10b981; margin-bottom: 8px;">WELCOME TO NONCHALANT PICTURES FILM CLUB</h1>
              <p style="color: #a3a3a3; font-size: 14px;">Cinema Appreciation, Discussion Forum & Peer-Review Collective</p>
              <hr style="border-color: #333; margin: 16px 0;" />
              <p>Hello <strong>${name}</strong>,</p>
              <p>Your membership pass (₹${amount}) has been recorded. You are now part of our creative collective.</p>
              <div style="background-color: #111; border: 1px solid #333; padding: 16px; border-radius: 6px; margin: 16px 0;">
                <p><strong>Member Name:</strong> ${name}</p>
                <p><strong>Contact:</strong> ${contact}</p>
                <p><strong>Pass Type:</strong> Film Club Membership</p>
                <p><strong>UPI Reference:</strong> ${utrNumber || "Direct App Pay"}</p>
              </div>
              <p style="color: #9ca3af; font-size: 12px;">You will receive private discussion circle invites and session notices directly via email/WhatsApp.</p>
            </div>
          `,
        });
      } catch (emailError) {
        console.warn("Failed to send email notification (non-fatal):", emailError);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Film Club Membership confirmed successfully.",
      data: {
        name,
        email,
        contact,
        amount,
        status: "verified",
      },
    });
  } catch (error: unknown) {
    console.error("UPI processing error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
