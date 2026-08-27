"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

// Faces kept visible: image focal point is top-center, overlay lightened on mobile
const slides = [
  {
    headline: "Protect What Matters.\nPlan What's Next.",
    copy: "Thoughtful insurance solutions designed around your family, health, vehicle, assets and financial future.",
    cta: "Explore Insurance Solutions",
    ctaHref: "/advisory",
    secondary: "Talk to an Expert",
    secondaryHref: "/contact",
    image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?q=80&w=1200&auto=format&fit=crop",
    pos: "object-[50%_16%] md:object-center",
  },
  {
    headline: "Your Future Deserves\na Stronger Safety Net",
    copy: "Get guidance to understand your insurance needs and choose protection aligned with your goals.",
    cta: "Get Expert Assistance",
    ctaHref: "/contact",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop",
    pos: "object-[50%_18%] md:object-center",
  },
  {
    headline: "Health Protection for\nLife's Unexpected Moments",
    copy: "Explore health insurance options designed to help you prepare for medical uncertainties.",
    cta: "Explore Health Insurance",
    ctaHref: "/health-insurance",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
    pos: "object-[50%_22%] md:object-center",
  },
  {
    headline: "Drive With Confidence",
    copy: "Protect your vehicle with insurance solutions suited to your driving and ownership needs.",
    cta: "Explore Motor Insurance",
    ctaHref: "/motor-insurance",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop",
    pos: "object-center",
  },
  {
    headline: "Insurance Guidance\nWith a Human Touch",
    copy: "Clear conversations. Practical guidance. Long-term protection.",
    cta: "Speak With PolicyBond",
    ctaHref: "/contact",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?q=80&w=1200&auto=format&fit=crop",
    pos: "object-[50%_20%] md:object-center",
  },
];

export default function HeroSlider() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 3000);
    return () => clearInterval(t);
  }, []);
  const s = slides[idx];

  return (
    <section className="relative overflow-hidden bg-[#0B1D3A] h-[520px] sm:h-[560px] md:h-[620px]">
      {/* Images */}
      {slides.map((sl, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[900ms] ${i === idx ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        >
          {/* use smaller width for mobile performance + proper decoding */}
          <img
            src={sl.image}
            alt=""
            decoding="async"
            fetchPriority={i === 0 ? "high" : "low"}
            loading={i === 0 ? "eager" : "lazy"}
            className={`w-full h-full object-cover ${sl.pos} ${i === idx ? "kenburns" : ""}`}
          />
          {/* Mobile: bottom-heavy gradient so faces at top stay visible */}
          <div className="absolute inset-0 md:hidden bg-gradient-to-t from-[#0B1D3A]/90 via-[#0B1D3A]/45 to-transparent" />
          <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-[#0B1D3A]/85 via-[#0B1D3A]/55 to-[#0B1D3A]/10" />
          <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      ))}

      {/* Content - on mobile aligned to bottom so faces at top are not covered */}
      <div className="relative h-full max-w-[1280px] mx-auto px-4 sm:px-6 flex items-end md:items-center pb-14 md:pb-0 pt-0">
        <div className="max-w-[620px] text-white w-full">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3 py-1.5 text-[10px] sm:text-[11px] tracking-wide backdrop-blur">
            <span className="w-2 h-2 rounded-full bg-[#C5A15B] animate-pulse" />
            Mumbai-based • Professional Insurance Assistance
          </div>
          <h1
            className="mt-4 text-[26px] sm:text-[34px] md:text-[48px] font-bold leading-[1.05] tracking-tight whitespace-pre-line break-words"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {s.headline}
          </h1>
          <p className="mt-3 text-[13.5px] sm:text-[15px] md:text-[16px] leading-6 text-white/80 max-w-[520px] line-clamp-3 sm:line-clamp-none">
            {s.copy}
          </p>
          <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row gap-3">
            <Link
              href={s.ctaHref}
              className="bg-white text-[#0B1D3A] rounded-full px-6 sm:px-7 py-3 sm:py-3 text-[14px] font-semibold hover:bg-slate-100 transition text-center w-full sm:w-auto"
            >
              {s.cta}
            </Link>
            {s.secondary && (
              <Link
                href={s.secondaryHref}
                className="border border-white/30 text-white rounded-full px-6 sm:px-7 py-3 text-[14px] font-semibold hover:bg-white/10 transition backdrop-blur text-center w-full sm:w-auto"
              >
                {s.secondary}
              </Link>
            )}
          </div>
          <p className="mt-3 text-[11px] text-white/50">Insurance subject to insurer terms & exclusions.</p>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-white" : "w-3 bg-white/40 hover:bg-white/70"}`}
          />
        ))}
      </div>
      <button
        onClick={() => setIdx((i) => (i - 1 + slides.length) % slides.length)}
        aria-label="Previous"
        className="hidden sm:grid absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 border border-white/20 text-white place-items-center hover:bg-white/20 backdrop-blur z-10"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        onClick={() => setIdx((i) => (i + 1) % slides.length)}
        aria-label="Next"
        className="hidden sm:grid absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 border border-white/20 text-white place-items-center hover:bg-white/20 backdrop-blur z-10"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </section>
  );
}
