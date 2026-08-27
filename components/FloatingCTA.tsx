"use client";
export default function FloatingCTA(){
  return (
    <div className="fixed bottom-4 left-4 right-4 lg:hidden z-40 safe-bottom">
      <a href="tel:+919820039882" className="flex items-center justify-center gap-2 bg-[#0B1D3A] text-white rounded-full py-3.5 font-semibold shadow-[0_8px_24px_rgba(11,29,58,0.35)]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.7 19.7 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.4 3a2 2 0 0 1-.6 1.7l-1.5 1.5a16 16 0 0 0 6 6l1.5-1.5a2 2 0 0 1 1.7-.6l3 .4A2 2 0 0 1 22 16.9z"/></svg>
        Call +91 98200 39882
      </a>
    </div>
  );
}
