"use client";
export default function WhatsAppButton(){
  const phone = "919820039882";
  const msg = encodeURIComponent("Hello PolicyBond, I need assistance with insurance. Please help me explore suitable options.");
  const href = `https://wa.me/${phone}?text=${msg}`;
  return (
    <>
      {/* Desktop floating - always visible */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="hidden lg:flex fixed bottom-6 right-6 z-[60] items-center gap-3 bg-[#25D366] text-white rounded-full pl-4 pr-5 py-3 font-semibold shadow-[0_8px_24px_rgba(0,0,0,0.28)] hover:bg-[#20bd5a] transition"
      >
        <span className="w-8 h-8 rounded-full bg-white grid place-items-center shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366"><path d="M19.05 4.94A9.91 9.91 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.78 9.78 0 0 0-2.86-6.99Z"/></svg>
        </span>
        WhatsApp Us
      </a>

      {/* Mobile: two-button dock - high z-index, always on top */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white/95 backdrop-blur border-t border-slate-200 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex gap-3">
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-full py-3.5 font-semibold shadow-md active:scale-[0.98] transition">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.9 9.9 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.8 9.8 0 0 0-2.86-6.99ZM12.04 20.14h-.01a8.1 8.1 0 0 1-4.14-1.13l-.3-.18-3.17.83.85-3.09-.2-.32A8.2 8.2 0 0 1 3.8 11.86c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42A8.18 8.18 0 0 1 20.29 12c0 4.54-3.7 8.24-8.25 8.24Z"/></svg>
          WhatsApp
        </a>
        <a href="tel:+919820039882" className="flex-1 flex items-center justify-center gap-2 bg-[#0B1D3A] text-white rounded-full py-3.5 font-semibold shadow-md active:scale-[0.98] transition">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.7 19.7 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.4 3a2 2 0 0 1-.6 1.7l-1.5 1.5a16 16 0 0 0 6 6l1.5-1.5a2 2 0 0 1 1.7-.6l3 .4A2 2 0 0 1 22 16.9z"/></svg>
          Call
        </a>
      </div>

      {/* WhatsApp floating bubble for mobile above dock - classic look */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="lg:hidden fixed bottom-[88px] right-4 z-[60] w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-[0_6px_20px_rgba(0,0,0,0.25)] border-2 border-white"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.9 9.9 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.8 9.8 0 0 0-2.86-6.99ZM12.04 20.14h-.01a8.1 8.1 0 0 1-4.14-1.13l-.3-.18-3.17.83.85-3.09-.2-.32A8.2 8.2 0 0 1 3.8 11.86c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42A8.18 8.18 0 0 1 20.29 12c0 4.54-3.7 8.24-8.25 8.24Z"/></svg>
      </a>
    </>
  );
}
