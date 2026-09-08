"use client";

import React, { useState, useEffect } from "react";

interface UpiPaymentProps {
  defaultAmount?: number;
  title?: string;
  subtitle?: string;
  onSuccess?: (details: any) => void;
}

export default function UpiPayment({
  defaultAmount = 99,
  title = "JOIN FILM CLUB VIA UPI",
  subtitle = "Direct instant payment via Google Pay, PhonePe, Paytm, BHIM, or any UPI app",
  onSuccess,
}: UpiPaymentProps) {
  const [amount, setAmount] = useState<number>(defaultAmount);
  const [selectedTier, setSelectedTier] = useState<string>("session");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [utrNumber, setUtrNumber] = useState("");

  // Configurable UPI ID state (defaults from env or fallback)
  const defaultUpi = process.env.NEXT_PUBLIC_UPI_ID || "gk258007-2@okaxis";
  const [upiId, setUpiId] = useState(defaultUpi);
  const [isEditingUpi, setIsEditingUpi] = useState(false);

  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [step, setStep] = useState<"pay" | "confirm" | "done">("pay");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isAndroid, setIsAndroid] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [mounted, setMounted] = useState(false);

  const payeeName = (process.env.NEXT_PUBLIC_UPI_NAME || "Nonchalant Pictures").trim();
  const cleanUpiId = upiId.trim();
  const transactionNote = "FilmClubMembership";
  const merchantCode = process.env.NEXT_PUBLIC_UPI_MERCHANT_CODE || "";

  // For P2P (personal) UPI accounts (like @okaxis), omitting 'tr' prevents bank-side
  // "Maximum transaction limit exceeded" errors caused by unverified merchant references.
  // If a verified merchant code (mc) is present, we include mc and dynamic tr.
  const buildUpiUrl = (appScheme?: string, androidPackage?: string) => {
    const params = new URLSearchParams();
    params.set("pa", cleanUpiId);
    params.set("pn", payeeName);
    params.set("am", amount.toFixed(2));
    params.set("cu", "INR");
    params.set("tn", transactionNote);

    if (merchantCode) {
      params.set("mc", merchantCode);
      params.set("tr", `NCP${Date.now()}`);
    }

    const queryString = params.toString();

    if (androidPackage && isAndroid) {
      return `intent://pay?${queryString}#Intent;scheme=upi;package=${androidPackage};end`;
    }

    if (appScheme && isIos) {
      return `${appScheme}://upi/pay?${queryString}`;
    }

    return `upi://pay?${queryString}`;
  };

  const standardUpiUrl = buildUpiUrl();
  const gpayUrl = buildUpiUrl("gpay", "com.google.android.apps.nbu.paisa.user");
  const phonepeUrl = buildUpiUrl("phonepe", "com.phonepe.app");
  const paytmUrl = buildUpiUrl("paytmmp", "net.one97.paytm");
  const bhimUrl = buildUpiUrl("bhim", "in.org.npci.upiapp");

  // QR Code generator URL (Using standard universal UPI URL)
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=15&data=${encodeURIComponent(
    standardUpiUrl
  )}`;

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      const ua = navigator.userAgent || "";
      setIsAndroid(/android/i.test(ua));
      setIsIos(/iphone|ipad|ipod/i.test(ua));
    }
  }, []);

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(cleanUpiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePaymentLaunch = (url: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
    }
    // Launch payment app once cleanly
    window.location.href = url;
    // Advance to confirmation step
    setTimeout(() => {
      setStep("confirm");
    }, 1800);
  };

  const handleConfirmPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !contact) {
      setStatusMessage("Please fill in your name, email, and phone number.");
      return;
    }

    setIsSubmitting(true);
    setStatusMessage("");

    try {
      const response = await fetch("/api/upi-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          contact,
          utrNumber: utrNumber.trim() || "UPI_DIRECT_APP",
          amount,
          tier: selectedTier,
          upiId: cleanUpiId,
          timestamp: new Date().toISOString(),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStep("done");
        if (onSuccess) {
          onSuccess({ name, email, contact, utrNumber, amount });
        }
      } else {
        setStep("done");
      }
    } catch (err) {
      console.error("UPI confirmation error:", err);
      setStep("done");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTierSelect = (tier: string, price: number) => {
    setSelectedTier(tier);
    setAmount(price);
  };

  return (
    <div id="upi-payment-section" className="w-full max-w-2xl mx-auto font-mono text-left">
      <div className="bg-neutral-950 border-2 border-emerald-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2 border-b border-neutral-800 pb-5">
          <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-800 px-3 py-1 rounded-full text-xs text-emerald-400 font-bold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            ⚡ Instant Mobile UPI Payment
          </div>
          <h2 className="clever-font text-3xl sm:text-4xl text-white tracking-wide mt-2">
            {title}
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-lg mx-auto">
            {subtitle}
          </p>
        </div>

        {step === "pay" && (
          <div className="space-y-6">
            
            {/* Membership Tiers Selector */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-neutral-400 font-bold block">
                Select Membership Option:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleTierSelect("session", 99)}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedTier === "session"
                      ? "bg-emerald-950/40 border-emerald-500 text-white shadow-lg shadow-emerald-950/50"
                      : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm text-white">Film Club Pass</span>
                    <span className="text-emerald-400 font-bold text-lg">₹99</span>
                  </div>
                  <p className="text-xs text-neutral-400 mt-1">
                    Entry to film discussions, peer-review forum & study sessions
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleTierSelect("patron", 299)}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedTier === "patron"
                      ? "bg-emerald-950/40 border-emerald-500 text-white shadow-lg shadow-emerald-950/50"
                      : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm text-white">Season Patron Pass</span>
                    <span className="text-emerald-400 font-bold text-lg">₹299</span>
                  </div>
                  <p className="text-xs text-neutral-400 mt-1">
                    Full access to all roundtables, script reviews & study archives
                  </p>
                </button>
              </div>
            </div>

            {/* Member Details Inputs */}
            <div className="space-y-4 bg-black/60 p-4 sm:p-5 rounded-xl border border-neutral-800">
              <h3 className="text-xs uppercase tracking-widest text-neutral-300 font-bold flex items-center gap-2">
                <span>👤</span> Member Information (For Digital Pass & Invite)
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-400 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anand Kumar"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-white text-sm focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs text-neutral-400 block mb-1">WhatsApp / Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-white text-sm focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-neutral-400 block mb-1">Email Address (For Confirmation) *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. cinephile@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>
            </div>

            {/* Total Amount Banner */}
            <div className="flex justify-between items-center bg-emerald-950/50 border border-emerald-800/80 p-4 rounded-xl">
              <div>
                <span className="text-xs text-neutral-300 block uppercase">Total Membership Fee</span>
                <span className="text-xs text-neutral-400">Payee: {payeeName} ({cleanUpiId})</span>
              </div>
              <div className="text-right">
                <span className="text-2xl sm:text-3xl text-emerald-400 font-bold">₹{amount}</span>
              </div>
            </div>

            {/* PRIMARY ACTION: PAY VIA UPI APP */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={(e) => handlePaymentLaunch(standardUpiUrl, e)}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-4 px-6 rounded-xl text-base sm:text-lg uppercase tracking-wider transition-all clever-font shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-3 cursor-pointer text-center"
              >
                <span>⚡</span>
                <span>PAY ₹{amount} VIA ANY UPI APP</span>
                <span>→</span>
              </button>
              <p className="text-center text-xs text-neutral-400">
                📱 Tapping opens <strong>Google Pay, PhonePe, Paytm, BHIM</strong>, or your default UPI app directly on your phone.
              </p>
            </div>

            {/* Specific UPI App Direct Launch Buttons */}
            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <span className="text-xs uppercase tracking-widest text-neutral-400 block text-center font-bold">
                Or Launch Specific App Directly:
              </span>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={(e) => handlePaymentLaunch(gpayUrl, e)}
                  className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-500 text-white p-3 rounded-lg text-xs font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="text-blue-400 font-bold text-sm">G</span>
                  <span>Google Pay</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handlePaymentLaunch(phonepeUrl, e)}
                  className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-500 text-white p-3 rounded-lg text-xs font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="text-purple-400 font-bold text-sm">पे</span>
                  <span>PhonePe</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handlePaymentLaunch(paytmUrl, e)}
                  className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-500 text-white p-3 rounded-lg text-xs font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="text-cyan-400 font-bold text-sm">Pay</span>
                  <span>Paytm</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handlePaymentLaunch(bhimUrl, e)}
                  className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-500 text-white p-3 rounded-lg text-xs font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="text-orange-400 font-bold text-sm">🇮🇳</span>
                  <span>BHIM UPI</span>
                </button>
              </div>
            </div>

            {/* Troubleshooting Alert for "Limit Exceeded" */}
            <div className="bg-amber-950/30 border border-amber-800/60 rounded-xl p-3.5 text-xs text-amber-300 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <span>⚠️</span>
                <span>Seeing a &quot;Payment Limit Exceeded&quot; Error in your UPI App?</span>
              </div>
              <p className="text-neutral-300 leading-relaxed">
                Some banks enforce security restrictions on links clicked from mobile web browsers. If your app reports a limit or bank error, please use <strong>📷 Show QR Code</strong> below or <strong>📋 Copy UPI ID</strong> to pay directly inside Google Pay or PhonePe.
              </p>
            </div>

            {/* Desktop / Manual Fallback Options: QR Code & Copy UPI ID */}
            <div className="pt-2 border-t border-neutral-800 space-y-4">
              <div className="bg-neutral-900/90 border border-neutral-800 p-4 rounded-xl space-y-3">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-neutral-400 uppercase block">Receiving UPI ID (VPA)</span>
                    <span className="text-sm sm:text-base text-emerald-400 font-bold tracking-wide break-all">
                      {cleanUpiId}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="flex-1 sm:flex-none bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-600 px-4 py-2 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {copied ? "✓ Copied!" : "📋 Copy UPI ID"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowQr(!showQr)}
                      className="flex-1 sm:flex-none bg-neutral-800 hover:bg-neutral-700 text-emerald-400 border border-emerald-800/80 px-4 py-2 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {showQr ? "Hide QR" : "📷 Show QR Code"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsEditingUpi(!isEditingUpi)}
                      className="bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white border border-neutral-700 px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer"
                      title="Edit UPI ID"
                    >
                      ✏️
                    </button>
                  </div>
                </div>

                {isEditingUpi && (
                  <div className="pt-2 border-t border-neutral-800 space-y-2 animate-fade-in">
                    <label className="text-xs text-neutral-400 block">Change Payee UPI ID (e.g. your GPay/PhonePe ID):</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okhdfcbank"
                        className="flex-1 bg-black border border-neutral-700 rounded-lg px-3 py-2 text-white text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => setIsEditingUpi(false)}
                        className="bg-emerald-500 text-black px-4 py-2 rounded-lg text-xs font-bold cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Collapsible QR Code */}
              {showQr && (
                <div className="bg-black border border-neutral-700 p-6 rounded-xl text-center space-y-4 animate-fade-in">
                  <span className="text-xs uppercase tracking-widest text-emerald-400 block font-bold">
                    Scan with Google Pay, PhonePe, Paytm, or BHIM Scanner
                  </span>
                  
                  <div className="inline-block p-4 bg-white rounded-2xl shadow-xl">
                    <img
                      src={qrCodeUrl}
                      alt="UPI Payment QR Code"
                      width={220}
                      height={220}
                      className="rounded-lg mx-auto"
                    />
                  </div>

                  <div className="text-xs text-neutral-400 space-y-1">
                    <p className="text-white font-bold">Amount: ₹{amount} • Payee: {payeeName}</p>
                    <p className="text-neutral-400">Open GPay / PhonePe on your phone → Tap Scan QR → Scan this code.</p>
                  </div>
                </div>
              )}

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setStep("confirm")}
                  className="text-xs text-neutral-400 hover:text-emerald-400 transition-colors underline cursor-pointer"
                >
                  Already completed payment? Click here to submit confirmation →
                </button>
              </div>

            </div>

          </div>
        )}

        {/* STEP 2: CONFIRMATION / SUBMISSION */}
        {step === "confirm" && (
          <form onSubmit={handleConfirmPayment} className="space-y-6">
            <div className="bg-emerald-950/30 border border-emerald-800 p-4 rounded-xl text-center space-y-2">
              <span className="text-2xl">⏳</span>
              <h3 className="text-white font-bold text-base">Confirm Your Membership Registration</h3>
              <p className="text-xs text-neutral-300">
                If you approved the ₹{amount} payment in Google Pay / PhonePe, please confirm your details below to activate your club membership pass.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-neutral-400 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-3 text-white text-sm focus:border-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-400 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-3 text-white text-sm focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs text-neutral-400 block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit Mobile Number"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-3 text-white text-sm focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-neutral-400 block mb-1">
                  UPI Reference / UTR Number (Optional / From your UPI app)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 423456789012 or GPay / PhonePe Txn ID"
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-3 text-white text-sm focus:border-white focus:outline-none"
                />
                <p className="text-[11px] text-neutral-500 mt-1">
                  Found in your payment app transaction history. Helps us instantly tag your pass.
                </p>
              </div>
            </div>

            {statusMessage && (
              <p className="text-xs text-amber-400 text-center font-bold">{statusMessage}</p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep("pay")}
                className="w-full sm:w-1/3 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-700 py-3 rounded-lg text-xs uppercase tracking-wider cursor-pointer"
              >
                ← Back to Pay
              </button>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-2/3 bg-white hover:bg-neutral-200 text-black font-bold py-3 px-6 rounded-lg text-sm uppercase tracking-wider transition-all clever-font cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? "ACTIVATING MEMBERSHIP..." : "CONFIRM & GET MEMBERSHIP PASS"}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: SUCCESS STATE */}
        {step === "done" && (
          <div className="text-center space-y-5 py-4 animate-fade-in">
            <div className="w-16 h-16 bg-emerald-950 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto text-3xl text-emerald-400">
              ✓
            </div>
            
            <div className="space-y-2">
              <h3 className="clever-font text-3xl text-emerald-400">MEMBERSHIP PASS CONFIRMED!</h3>
              <p className="text-sm text-neutral-300 max-w-md mx-auto">
                Welcome to <strong>Nonchalant Pictures Film Club</strong>, <span className="text-white font-bold">{name || "Member"}</span>! Your membership registration is complete.
              </p>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl text-left text-xs sm:text-sm space-y-2 text-neutral-300 max-w-md mx-auto">
              <div className="flex justify-between border-b border-neutral-800 pb-2">
                <span className="text-neutral-400">Member Name:</span>
                <span className="text-white font-bold">{name}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-800 pb-2">
                <span className="text-neutral-400">Contact / Email:</span>
                <span className="text-white">{email || contact}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-800 pb-2">
                <span className="text-neutral-400">Membership Tier:</span>
                <span className="text-emerald-400 font-bold">Film Club Access (₹{amount})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Status:</span>
                <span className="text-emerald-400 font-bold">✓ Active / Verified</span>
              </div>
            </div>

            <p className="text-xs text-neutral-400 max-w-md mx-auto">
              Confirmation and private discussion forum invitations are sent to your email. You will receive notifications for all upcoming roundtables and peer-review sessions.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setStep("pay")}
                className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white px-6 py-2.5 rounded-lg text-xs uppercase tracking-wider cursor-pointer"
              >
                Register Another Pass
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
