"use client";
export default function WhatsAppButton(){
  const phone = "919820039882";
  const msg = encodeURIComponent("Hello PolicyBond, I need assistance with insurance. Please help me explore suitable options.");
  const href = `https://wa.me/${phone}?text=${msg}`;
  return (
    <>
      {/* Desktop floating */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="hidden lg:flex fixed bottom-6 right-6 z-40 items-center gap-3 bg-[#25D366] text-white rounded-full pl-4 pr-5 py-3 font-semibold shadow-[0_8px_24px_rgba(0,0,0,0.22)] hover:bg-[#20bd5a] transition"
      >
        <span className="w-8 h-8 rounded-full bg-white grid place-items-center shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366"><path d="M19.05 4.94A9.91 9.91 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.78 9.78 0 0 0-2.86-6.99Zm-7.01 15.2h-.01a8.13 8.13 0 0 1-4.14-1.13l-.3-.18-3.17.83.85-3.09-.2-.32a8.2 8.2 0 0 1-1.27-4.39c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.42 5.82c0 4.54-3.7 8.24-8.25 8.24Zm6.79-11.2a6.83 6.83 0 0 0-4.85-2.01c-3.78 0-6.86 3.08-6.86 6.86 0 1.21.32 2.39.92 3.43l-1 3.64 3.73-.98a6.84 6.84 0 0 0 3.26.83h.01c3.78 0 6.86-3.08 6.86-6.86a6.81 6.81 0 0 0-2.02-4.84l.05.1Zm-1.23 5.12c-.17-.09-.99-.49-1.14-.54-.15-.06-.26-.09-.37.09-.11.17-.42.54-.52.65-.09.11-.19.12-.36.04-.17-.09-.72-.27-1.37-.85-.5-.45-.84-1-1-1.17-.1-.17-.01-.26.08-.35.08-.08.17-.19.26-.29.09-.09.12-.15.17-.26.06-.11.03-.2-.01-.29-.04-.09-.36-.87-.5-1.19-.13-.31-.26-.27-.37-.27h-.31c-.11 0-.29.04-.44.2-.15.15-.58.57-.58 1.39s.59 1.61.68 1.72c.08.11 1.17 1.79 2.83 2.51.4.17.7.27.94.35.4.12.76.1.98.06.3-.04.89-.36.99-.72.1-.36.1-.66.07-.72-.03-.06-.11-.09-.28-.17Z"/></svg>
        </span>
        WhatsApp Us
      </a>

      {/* Mobile: stacked above Call button - two-button dock */}
      <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40 flex gap-3 safe-bottom">
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-full py-3.5 font-semibold shadow-[0_8px_24px_rgba(0,0,0,0.22)]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.91 9.91 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.78 9.78 0 0 0-2.86-6.99Zm-7.01 15.2h-.01a8.13 8.13 0 0 1-4.14-1.13l-.3-.18-3.17.83.85-3.09-.2-.32a8.2 8.2 0 0 1-1.27-4.39c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.42 5.82c0 4.54-3.7 8.24-8.25 8.24Z"/></svg>
          WhatsApp
        </a>
        <a href="tel:+919820039882" className="flex-1 flex items-center justify-center gap-2 bg-[#0B1D3A] text-white rounded-full py-3.5 font-semibold shadow-[0_8px_24px_rgba(11,29,58,0.35)]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.7 19.7 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.4 3a2 2 0 0 1-.6 1.7l-1.5 1.5a16 16 0 0 0 6 6l1.5-1.5a2 2 0 0 1 1.7-.6l3 .4A2 2 0 0 1 22 16.9z"/></svg>
          Call
        </a>
      </div>
    </>
  );
}
