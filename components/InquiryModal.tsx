"use client";
import { useEffect, useState } from "react";
import InquiryForm from "./InquiryForm";

type Detail = { product?: string; source?: string };

export default function InquiryModal() {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState<string>("Life Insurance");
  const [source, setSource] = useState<string>("Website Modal");

  useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent<Detail>;
      if (ce.detail?.product) setProduct(ce.detail.product);
      if (ce.detail?.source) setSource(ce.detail.source);
      setOpen(true);
    };
    window.addEventListener("open-inquiry" as any, handler as EventListener);
    return () => window.removeEventListener("open-inquiry" as any, handler as EventListener);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // expose global helper for non-react CTA links
  useEffect(() => {
    (window as any).openInquiry = (product?: string, source?: string) => {
      window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { product, source } }));
    };
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center">
      {/* backdrop */}
      <button
        aria-label="Close"
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-[#0B1D3A]/60 backdrop-blur-sm"
      />
      {/* panel */}
      <div className="relative bg-[#F8FAFC] w-full sm:max-w-[560px] max-h-[92vh] sm:max-h-[88vh] rounded-t-[20px] sm:rounded-[20px] shadow-2xl overflow-hidden flex flex-col animate-slideUp">
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white sticky top-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#25D366] text-white grid place-items-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.9 9.9 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.8 9.8 0 0 0-2.86-6.99Z"/></svg>
            </div>
            <div>
              <div className="font-bold text-[#0B1D3A] text-sm leading-none">Request on WhatsApp</div>
              <div className="text-[12px] text-slate-500">Instant inquiry • Response from PolicyBond</div>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-9 h-9 rounded-full border border-slate-200 bg-white grid place-items-center hover:bg-slate-50"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="overflow-auto p-4 sm:p-6 flex-1">
          <InquiryForm
            defaultProduct={product}
            source={source}
            showTitle={false}
            onSuccess={() => {
              // keep modal open to show success state; auto-close after delay is optional
            }}
          />
          <p className="text-center text-[11px] text-slate-400 mt-3">Your details will open in WhatsApp for you to review before sending.</p>
        </div>
      </div>
    </div>
  );
}

export function openInquiry(product?: string, source?: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { product, source } }));
  }
}
