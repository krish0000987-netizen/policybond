"use client";
import Link from "next/link";

export function SectionTitle({ kicker, title, desc, light }: { kicker?: string; title: string; desc?: string; light?: boolean }) {
  return (
    <div className="max-w-3xl">
      {kicker && <div className={`text-[11px] tracking-[0.16em] font-semibold mb-3 ${light ? "text-[#C5A15B]" : "text-[#1E3A8A]"}`}>{kicker}</div>}
      <h2
        className={`text-[22px] sm:text-[28px] md:text-[36px] font-bold leading-[1.1] tracking-tight ${light ? "text-white" : "text-[#0B1D3A]"}`}
        style={{ fontFamily: "var(--font-manrope)" }}
      >
        {title}
      </h2>
      {desc && <p className={`mt-3 text-[14px] sm:text-[15px] leading-6 ${light ? "text-white/70" : "text-slate-600"}`}>{desc}</p>}
    </div>
  );
}

export function CTASection() {
  return (
    <section className="bg-[#0B1D3A] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, #C5A15B 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8 relative">
        <div className="w-full">
          <h3 className="text-white text-[22px] sm:text-[26px] md:text-[32px] font-bold leading-tight" style={{ fontFamily: "var(--font-manrope)" }}>
            Your Protection Starts With the Right Conversation.
          </h3>
          <p className="text-white/70 mt-2 text-[14px] sm:text-[14.5px] max-w-xl">Tell us what you want to protect — inquiry goes directly to WhatsApp for quick response.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
          <button onClick={() => window.dispatchEvent(new CustomEvent("open-inquiry", { detail: { product: "General Inquiry", source: "CTA Section" } }))} className="bg-[#25D366] text-white rounded-full px-7 py-3.5 text-[14px] font-semibold hover:bg-[#20bd5a] transition text-center flex items-center justify-center gap-2 w-full sm:w-auto">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.9 9.9 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.8 9.8 0 0 0-2.86-6.99Z"/></svg>
            Inquire on WhatsApp
          </button>
          <Link href="/contact" className="bg-white text-[#0B1D3A] rounded-full px-7 py-3.5 text-[14px] font-semibold hover:bg-slate-100 transition text-center w-full sm:w-auto">
            Request Form
          </Link>
          <a href="tel:+919820039882" className="border border-white/20 text-white rounded-full px-7 py-3.5 text-[14px] font-semibold hover:bg-white/10 transition text-center w-full sm:w-auto">
            +91 98200 39882
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHero({ kicker, title, desc, cta, image, imageAlt }: { kicker?: string; title: string; desc: string; cta?: { label: string; href: string }; image: string; imageAlt: string }) {
  return (
    <section className="bg-[#F8FAFC] border-b border-slate-100">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-10 md:py-14 grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
        <div className="order-1">
          {kicker && <div className="text-[11px] tracking-[0.16em] font-semibold text-[#1E3A8A] mb-3">{kicker}</div>}
          <h1 className="text-[26px] sm:text-[32px] md:text-[44px] font-bold leading-[1.05] tracking-tight text-[#0B1D3A]" style={{ fontFamily: "var(--font-manrope)" }}>
            {title}
          </h1>
          <p className="mt-3 sm:mt-4 text-[14px] sm:text-[15.5px] leading-6 sm:leading-7 text-slate-600 max-w-xl">{desc}</p>
          {cta && (
            <Link href={cta.href} className="inline-flex mt-6 bg-[#0B1D3A] text-white rounded-full px-7 py-3 text-[14px] font-semibold hover:bg-[#112B56] transition w-full sm:w-auto justify-center">
              {cta.label}
            </Link>
          )}
          <p className="mt-3 text-[11px] sm:text-[12px] text-slate-400">Insurance is subject to insurer terms, conditions & exclusions. Please read policy wording.</p>
        </div>
        <div className="order-2 relative rounded-[16px] sm:rounded-[20px] overflow-hidden shadow-premium aspect-[4/3] bg-slate-200">
          <img src={image} alt={imageAlt} className="w-full h-full object-cover object-[50%_18%] md:object-center" loading="eager" decoding="async" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
