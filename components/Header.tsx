"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Insurance", href: "#",
    children: [
      { label: "Life Insurance", href: "/life-insurance" },
      { label: "Health Insurance", href: "/health-insurance" },
      { label: "Motor Insurance", href: "/motor-insurance" },
      { label: "General Insurance", href: "/general-insurance" },
    ]
  },
  { label: "Advisory", href: "/advisory" },
  { label: "Claims Assistance", href: "/claims-assistance" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [insOpen, setInsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { setOpen(false); setInsOpen(false); }, [pathname]);

  return (
    <>
      <header className={`sticky top-0 z-50 bg-white border-b transition-all ${scrolled ? "shadow-[0_2px_20px_rgba(11,29,58,0.08)] py-0 border-slate-200" : "py-0 border-slate-100"}`}>
        {/* top bar */}
        <div className="hidden lg:flex bg-[#0B1D3A] text-white text-[12px] tracking-wide">
          <div className="max-w-[1280px] mx-auto w-full px-6 py-2 flex items-center justify-between">
            <span className="opacity-80">Mumbai, Maharashtra • Professional insurance assistance across India</span>
            <span className="flex items-center gap-4">
              <a href="tel:+919820039882" className="hover:opacity-80 transition">+91 98200 39882</a>
              <span className="opacity-30">|</span>
              <span className="opacity-70">Mon–Sat • Guidance by appointment</span>
            </span>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-3 sm:px-4 lg:px-6 flex items-center justify-between h-[60px] sm:h-[68px] lg:h-[72px] gap-2">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 min-w-0">
            <img src="/logo.png" alt="PolicyBond Logo" className="h-[34px] sm:h-[42px] lg:h-[48px] w-auto object-contain shrink-0" />
            <div className="leading-none min-w-0">
              <div className="font-extrabold tracking-[0.12em] text-[14px] sm:text-[17px] text-[#0B1D3A] whitespace-nowrap" style={{fontFamily:"var(--font-manrope)"}}>POLICYBOND</div>
              <div className="text-[8px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] text-slate-500 font-medium -mt-[1px] sm:-mt-[2px] whitespace-nowrap">Insurance Marketing Pvt. Ltd.</div>
            </div>
          </Link>

          {/* desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {nav.map(item => (
              item.children ? (
                <div key={item.label} className="relative group">
                  <button className={`px-3 py-2 text-[13.5px] font-medium flex items-center gap-1 ${pathname.startsWith("/life")||pathname.startsWith("/health")||pathname.startsWith("/motor")||pathname.startsWith("/general") ? "text-[#1E3A8A]" : "text-slate-700"} hover:text-[#1E3A8A]`}>
                    {item.label}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 9l6 6 6-6"/></svg>
                  </button>
                  <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                    <div className="bg-white rounded-xl shadow-premium border border-slate-200 py-2 w-[220px]">
                      {item.children.map(c=>(
                        <Link key={c.href} href={c.href} className="block px-4 py-2.5 text-[13.5px] text-slate-700 hover:bg-slate-50 hover:text-[#1E3A8A]">{c.label}</Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={item.href}
                  className={`px-3 py-2 text-[13.5px] font-medium ${pathname===item.href ? "text-[#1E3A8A]" : "text-slate-700 hover:text-[#1E3A8A]"} transition`}>
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+919820039882" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0B1D3A] border border-slate-200 rounded-full px-4 py-2 hover:border-[#0B1D3A]/30 transition">
              <span className="w-7 h-7 rounded-full bg-[#0B1D3A] text-white grid place-items-center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.7 19.7 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.4 3a2 2 0 0 1-.6 1.7l-1.5 1.5a16 16 0 0 0 6 6l1.5-1.5a2 2 0 0 1 1.7-.6l3 .4A2 2 0 0 1 22 16.9z"/></svg></span>
              +91 98200 39882
            </a>
            <button onClick={() => window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { product: "General Inquiry", source: "Header CTA" } }))} className="bg-[#0B1D3A] text-white text-[13.5px] font-semibold rounded-full px-6 py-2.5 hover:bg-[#112B56] transition shadow-[0_6px_18px_rgba(11,29,58,0.25)]">Get Expert Assistance</button>
          </div>

          {/* mobile */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="https://wa.me/919820039882?text=Hello%20PolicyBond%2C%20I%20need%20insurance%20assistance." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-9 h-9 rounded-full bg-[#25D366] text-white grid place-items-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.9 9.9 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.8 9.8 0 0 0-2.86-6.99ZM12.04 20.14h-.01a8.1 8.1 0 0 1-4.14-1.13l-.3-.18-3.17.83.85-3.09-.2-.32A8.2 8.2 0 0 1 3.8 11.86c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42A8.18 8.18 0 0 1 20.29 12c0 4.54-3.7 8.24-8.25 8.24Zm6.79-11.2a6.83 6.83 0 0 0-4.85-2.01c-3.78 0-6.86 3.08-6.86 6.86 0 1.21.32 2.39.92 3.43l-1 3.64 3.73-.98a6.84 6.84 0 0 0 3.26.83h.01c3.78 0 6.86-3.08 6.86-6.86a6.81 6.81 0 0 0-2.02-4.85Z"/></svg>
            </a>
            <a href="tel:+919820039882" className="w-9 h-9 rounded-full bg-[#0B1D3A] text-white grid place-items-center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.7 19.7 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.4 3a2 2 0 0 1-.6 1.7l-1.5 1.5a16 16 0 0 0 6 6l1.5-1.5a2 2 0 0 1 1.7-.6l3 .4A2 2 0 0 1 22 16.9z"/></svg></a>
            <button onClick={()=>setOpen(!open)} className="w-9 h-9 rounded-full border border-slate-200 grid place-items-center">
              {open ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M18 6L6 18M6 6l12 12"/></svg> :
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 6h18M3 12h18M3 18h18"/></svg>}
            </button>
          </div>
        </div>

        {/* mobile drawer */}
        {open && (
          <div className="lg:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-68px)] overflow-auto">
            <div className="px-4 py-4 space-y-1">
              {nav.map(item=>(
                item.children ? (
                  <div key={item.label}>
                    <button onClick={()=>setInsOpen(!insOpen)} className="w-full flex items-center justify-between py-3 text-[15px] font-medium text-slate-800 border-b border-slate-100">
                      {item.label}
                      <svg className={`${insOpen?"rotate-180":""} transition`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 9l6 6 6-6"/></svg>
                    </button>
                    {insOpen && <div className="pl-3 py-2 space-y-1 bg-slate-50 rounded-xl mt-2">
                      {item.children.map(c=> <Link key={c.href} href={c.href} className="block py-2.5 text-[14px] text-slate-700">{c.label}</Link>)}
                    </div>}
                  </div>
                ) : (
                  <Link key={item.href} href={item.href} className="block py-3 text-[15px] font-medium text-slate-800 border-b border-slate-100">{item.label}</Link>
                )
              ))}
              <button onClick={() => window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { product: "General Inquiry", source: "Header Mobile CTA" } }))} className="mt-4 block w-full text-center bg-[#25D366] text-white rounded-full py-3 font-semibold">Inquire on WhatsApp</button>
              <Link href="/contact" className="block text-center bg-[#0B1D3A] text-white rounded-full py-3 font-semibold">Get Expert Assistance</Link>
              <a href="tel:+919820039882" className="block text-center border border-slate-200 rounded-full py-3 font-semibold text-[#0B1D3A]">Call +91 98200 39882</a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
