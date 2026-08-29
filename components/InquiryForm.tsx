"use client";
import { useState } from "react";

export const WHATSAPP_PHONE = "919820039882";

const PRODUCTS = [
  "Life Insurance",
  "Health Insurance",
  "Motor Insurance",
  "General Insurance",
  "Advisory / Review",
  "Claims Assistance",
  "Other",
];

export function buildWhatsAppMessage(data: {
  name: string;
  mobile: string;
  email: string;
  product: string;
  existing: string;
  time: string;
  message: string;
  source: string;
}) {
  const lines = [
    `*New Inquiry - PolicyBond* 👋`,
    ``,
    `Hello PolicyBond team, I need assistance with *${data.product}*.`,
    ``,
    `👤 *Name:* ${data.name}`,
    `📱 *Mobile:* ${data.mobile}`,
    `📧 *Email:* ${data.email || "Not provided"}`,
    `📋 *Insurance:* ${data.product}`,
    `🏷️ *Existing Policy:* ${data.existing}`,
    `⏰ *Preferred Time:* ${data.time || "Anytime"}`,
    ``,
    `💬 *Message:* ${data.message || "Please guide me for suitable options."}`,
    ``,
    `📍 *Source:* ${data.source}`,
    ``,
    `_Sent via policybond.co.in website_`,
  ];
  return lines.join("\n");
}

export function getWhatsAppHref(message: string, phone = WHATSAPP_PHONE) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

type Props = {
  defaultProduct?: string;
  source?: string;
  compact?: boolean;
  title?: string;
  subtitle?: string;
  showTitle?: boolean;
  className?: string;
  onSuccess?: () => void;
};

export default function InquiryForm({
  defaultProduct = "Life Insurance",
  source = "Website Inquiry",
  compact = false,
  title = "Request Assistance",
  subtitle = "Fill the form and we'll connect on WhatsApp instantly — or we'll call you back.",
  showTitle = true,
  className = "",
  onSuccess,
}: Props) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState(defaultProduct);
  const [existing, setExisting] = useState("No");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [waHref, setWaHref] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    const m = mobile.replace(/\D/g, "");
    if (m.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const cleanMobile = m.length === 10 ? `+91 ${m}` : `+${m}`;
    const msg = buildWhatsAppMessage({
      name: name.trim(),
      mobile: cleanMobile,
      email: email.trim(),
      product,
      existing,
      time: time.trim(),
      message: message.trim(),
      source,
    });

    const href = getWhatsAppHref(msg);
    setWaHref(href);
    setSent(true);
    // open WhatsApp
    window.open(href, "_blank", "noopener,noreferrer");
    onSuccess?.();
  };

  const handleWhatsAppAgain = () => {
    if (waHref) window.open(waHref, "_blank", "noopener,noreferrer");
  };

  if (sent) {
    return (
      <div className={`bg-white rounded-[20px] border border-slate-200 shadow-premium p-6 md:p-7 ${className}`}>
        {showTitle && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 grid place-items-center text-lg">✓</div>
            <div>
              <div className="font-bold text-[#0B1D3A]">Request ready — opening WhatsApp</div>
              <div className="text-[13px] text-slate-500">Your inquiry is prepared for WhatsApp. If it didn&apos;t open automatically, tap below.</div>
            </div>
          </div>
        )}
        <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center">
          <div className="text-emerald-700 font-semibold text-sm">Details pre-filled in WhatsApp</div>
          <div className="text-[12.5px] text-emerald-700/70 mt-1">We&apos;ll respond quickly at +91 98200 39882. You can also call us directly.</div>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={handleWhatsAppAgain}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-full py-3 font-semibold hover:bg-[#20bd5a] transition text-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.9 9.9 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.8 9.8 0 0 0-2.86-6.99Z"/></svg>
              Open WhatsApp Again
            </button>
            <a
              href="tel:+919820039882"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0B1D3A] text-white rounded-full py-3 font-semibold hover:bg-[#112B56] transition text-sm"
            >
              Call +91 98200 39882
            </a>
          </div>
          <button
            onClick={() => setSent(false)}
            className="mt-4 text-[12.5px] font-medium text-slate-600 hover:text-[#0B1D3A] underline underline-offset-4"
          >
            Edit details & send again
          </button>
        </div>
        <div className="mt-4 rounded-xl bg-[#F8FAFC] border border-slate-200 p-3">
          <div className="text-[11px] font-semibold tracking-wide text-slate-500">PREVIEW MESSAGE</div>
          <div className="mt-1 text-[12.5px] text-slate-700 whitespace-pre-wrap break-words leading-5">
            {waHref ? decodeURIComponent(waHref.split("text=")[1] || "") : ""}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-[20px] border border-slate-200 shadow-premium p-6 md:p-7 ${className}`}>
      {showTitle && (
        <>
          <div className="font-semibold text-[#0B1D3A] text-[17px] md:text-lg">{title}</div>
          <p className="text-[13px] text-slate-500 mt-1 leading-5">{subtitle}</p>
          <div className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide bg-[#25D366]/10 text-[#128C38] border border-[#25D366]/20 rounded-full px-3 py-1">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" /> Sends directly to WhatsApp • {WHATSAPP_PHONE.replace(/(\d{2})(\d{5})(\d{5})/, "+$1 $2 $3")}
          </div>
        </>
      )}

      <form onSubmit={handleSubmit} className={`${showTitle ? "mt-6" : "mt-0"} space-y-4`}>
        <div className={`grid gap-4 ${compact ? "grid-cols-1" : "md:grid-cols-2 gap-4"}`}>
          <div>
            <label className="text-[12px] font-medium text-slate-700">Full Name<span className="text-red-500">*</span></label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#0B1D3A] focus:ring-2 focus:ring-[#0B1D3A]/10 bg-white"
            />
          </div>
          <div>
            <label className="text-[12px] font-medium text-slate-700">Mobile Number<span className="text-red-500">*</span></label>
            <input
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+91 9XXXX XXXXX"
              inputMode="numeric"
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#0B1D3A] focus:ring-2 focus:ring-[#0B1D3A]/10 bg-white"
            />
          </div>
        </div>

        <div>
          <label className="text-[12px] font-medium text-slate-700">Email <span className="text-slate-400 font-normal">(optional)</span></label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#0B1D3A] focus:ring-2 focus:ring-[#0B1D3A]/10 bg-white"
          />
        </div>

        <div className={`grid gap-4 ${compact ? "grid-cols-1" : "md:grid-cols-2 gap-4"}`}>
          <div>
            <label className="text-[12px] font-medium text-slate-700">Insurance Requirement</label>
            <select
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white outline-none focus:border-[#0B1D3A]"
            >
              {PRODUCTS.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[12px] font-medium text-slate-700">Existing Policy?</label>
            <select
              value={existing}
              onChange={(e) => setExisting(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white outline-none focus:border-[#0B1D3A]"
            >
              <option value="No">No</option>
              <option value="Yes">Yes</option>
              <option value="Not sure">Not sure</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-[12px] font-medium text-slate-700">Preferred Contact Time <span className="text-slate-400 font-normal">(optional)</span></label>
          <input
            value={time}
            onChange={(e) => setTime(e.target.value)}
            placeholder="e.g., Tomorrow 11am–1pm"
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#0B1D3A] focus:ring-2 focus:ring-[#0B1D3A]/10 bg-white"
          />
        </div>

        <div>
          <label className="text-[12px] font-medium text-slate-700">Message <span className="text-slate-400 font-normal">(optional)</span></label>
          <textarea
            rows={compact ? 2 : 3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us briefly about your need... e.g., Need health cover for family of 4, budget 25k"
            className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#0B1D3A] focus:ring-2 focus:ring-[#0B1D3A]/10 bg-white resize-none"
          />
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-[13px] px-4 py-2.5">{error}</div>
        )}

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-full py-3.5 font-semibold hover:bg-[#20bd5a] transition shadow-[0_6px_18px_rgba(37,211,102,0.35)] text-[14px]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.9 9.9 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.8 9.8 0 0 0-2.86-6.99Z"/></svg>
          Send Inquiry via WhatsApp
        </button>

        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
          <span className="h-px flex-1 bg-slate-200" /> or <span className="h-px flex-1 bg-slate-200" />
        </div>

        <a
          href="tel:+919820039882"
          className="w-full inline-flex items-center justify-center gap-2 bg-white border border-slate-200 text-[#0B1D3A] rounded-full py-3 font-semibold hover:border-[#0B1D3A]/20 hover:bg-slate-50 transition text-[14px]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.7 19.7 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.4 3a2 2 0 0 1-.6 1.7l-1.5 1.5a16 16 0 0 0 6 6l1.5-1.5a2 2 0 0 1 1.7-.6l3 .4A2 2 0 0 1 22 16.9z"/></svg>
          Call +91 98200 39882
        </a>

        <p className="text-[11px] text-slate-400 text-center leading-4">
          By submitting, you agree to be contacted on WhatsApp/call about insurance assistance. Insurance subject to insurer terms & exclusions.
        </p>
      </form>
    </div>
  );
}
