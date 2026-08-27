"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const slides = [
  {
    headline: "Protect What Matters.\nPlan What's Next.",
    copy: "Thoughtful insurance solutions designed around your family, health, vehicle, assets and financial future.",
    cta: "Explore Insurance Solutions",
    ctaHref: "/advisory",
    secondary: "Talk to an Expert",
    secondaryHref: "/contact",
    image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?q=80&w=2070&auto=format&fit=crop",
  },
  {
    headline: "Your Future Deserves\na Stronger Safety Net",
    copy: "Get guidance to understand your insurance needs and choose protection aligned with your goals.",
    cta: "Get Expert Assistance",
    ctaHref: "/contact",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2069&auto=format&fit=crop",
  },
  {
    headline: "Health Protection for\nLife's Unexpected Moments",
    copy: "Explore health insurance options designed to help you prepare for medical uncertainties.",
    cta: "Explore Health Insurance",
    ctaHref: "/health-insurance",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
  },
  {
    headline: "Drive With Confidence",
    copy: "Protect your vehicle with insurance solutions suited to your driving and ownership needs.",
    cta: "Explore Motor Insurance",
    ctaHref: "/motor-insurance",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2069&auto=format&fit=crop",
  },
  {
    headline: "Insurance Guidance\nWith a Human Touch",
    copy: "Clear conversations. Practical guidance. Long-term protection.",
    cta: "Speak With PolicyBond",
    ctaHref: "/contact",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function HeroSlider() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % slides.length), 3000);
    return () => clearInterval(t);
  }, []);

  const s = slides[idx];

  return (
    <section className="relative h-[560px] md:h-[620px] overflow-hidden bg-[#0B1D3A]">
      {/* images */}
      {slides.map((sl, i) => (
        <div key={i} className={`absolute inset-0 transition-opacity duration-[900ms] ${i === idx ? "opacity-100" : "opacity-0"}`}>
          <img src={sl.image} alt="" className={`w-full h-full object-cover ${i===idx ? "kenburns" : ""}`} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1D3A]/85 via-[#0B1D3A]/55 to-[#0B1D3A]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
      ))}

      <div className="relative max-w-[1280px] mx-auto px-6 h-full flex items-center">
        <div className="max-w-[620px] text-white">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3 py-1.5 text-[11px] tracking-wide backdrop-blur">
            <span className="w-2 h-2 rounded-full bg-[#C5A15B] animate-pulse" />
            Mumbai-based • Professional Insurance Assistance
          </div>
          <h1 className="mt-5 text-[34px] md:text-[48px] font-bold leading-[1.05] tracking-tight whitespace-pre-line" style={{fontFamily:"var(--font-manrope)"}}>
            {s.headline}
          </h1>
          <p className="mt-4 text-[15px] md:text-[16px] leading-6 text-white/80 max-w-[520px]">{s.copy}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={s.ctaHref} className="bg-white text-[#0B1D3A] rounded-full px-7 py-3 text-[14px] font-semibold hover:bg-slate-100 transition">
              {s.cta}
            </Link>
            {s.secondary && (
              <Link href={s.secondaryHref} className="border border-white/30 text-white rounded-full px-7 py-3 text-[14px] font-semibold hover:bg-white/10 transition backdrop-blur">
                {s.secondary}
              </Link>
            )}
          </div>
          <p className="mt-4 text-[11px] text-white/50">Insurance subject to insurer terms, conditions & exclusions.</p>
        </div>
      </div>

      {/* controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} aria-label={`Go to slide ${i+1}`}
              className={`h-1.5 rounded-full transition-all ${i===idx ? "w-8 bg-white" : "w-3 bg-white/40 hover:bg-white/70"}`} />
          ))}
        </div>
      </div>
      <button onClick={()=>setIdx(i=>(i-1+slides.length)%slides.length)} aria-label="Previous"
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white grid place-items-center hover:bg-white/20 backdrop-blur">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <button onClick={()=>setIdx(i=>(i+1)%slides.length)} aria-label="Next"
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white grid place-items-center hover:bg-white/20 backdrop-blur">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </section>
  );
}
