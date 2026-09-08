import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(req: NextRequest) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { success: false, message: "Razorpay credentials are missing on the server." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { amount, name, email, contact, plusOnes } = body;

    // Convert amount in Rupees to Paise (e.g., 99 INR -> 9900 Paise)
    const amountInPaise = Math.round(Number(amount) * 100);

    if (isNaN(amountInPaise) || amountInPaise < 100) {
      return NextResponse.json(
        { success: false, message: "Amount must be at least ₹1 (100 paise)." },
        { status: 400 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const options = {
      amount: amountInPaise,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: {
        name: name || "",
        email: email || "",
        contact: contact || "",
        plusOnes: String(plusOnes || 0),
        event: "Nonchalant Pictures Film Club - LoveIsColdMinus Discussion & Preview",
        type: "Film Club Session Membership Pass",
      },
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json({
      success: true,
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || keyId,
    });
  } catch (error: unknown) {
    const err = error as Error;
    console.error("Razorpay Create Order Error:", err);
    return NextResponse.json(
      { success: false, message: err?.message || "Failed to create Razorpay order." },
      { status: 500 }
    );
  }
}
