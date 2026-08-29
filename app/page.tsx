import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import { SectionTitle, CTASection } from "@/components/UI";
import InquiryForm from "@/components/InquiryForm";

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* Trust Strip */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { t: "Personalised Guidance", d: "Solutions based on individual needs", icon: "◈" },
            { t: "Multiple Protection Needs", d: "Life, health, motor & general insurance", icon: "⬢" },
            { t: "Customer-Focused Support", d: "Assistance throughout the journey", icon: "◆" },
            { t: "Mumbai-Based Expertise", d: "Professional insurance assistance", icon: "⬣" },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-premium">
              <div className="w-9 h-9 rounded-xl bg-[#0B1D3A] text-[#C5A15B] grid place-items-center text-sm">{c.icon}</div>
              <div className="mt-3 font-semibold text-[#0B1D3A] text-[14px] leading-tight">{c.t}</div>
              <div className="text-[13px] text-slate-500 mt-1 leading-5">{c.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Insurance Solutions */}
      <section className="bg-[#F8FAFC] py-10 sm:py-14 md:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <SectionTitle kicker="SOLUTIONS" title="Protection Designed Around Your Life" desc="Explore insurance categories and get guidance to understand which protection fits your priorities." />
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              { title: "Life Insurance", desc: "Protect your family's financial future.", img: "https://images.unsplash.com/photo-1609220136736-443140cffec6?q=80&w=800&auto=format&fit=crop", href: "/life-insurance" },
              { title: "Health Insurance", desc: "Prepare for healthcare expenses and medical uncertainties.", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop", href: "/health-insurance" },
              { title: "Motor Insurance", desc: "Protect your car or two-wheeler.", img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800&auto=format&fit=crop", href: "/motor-insurance" },
              { title: "General Insurance", desc: "Protection for important assets and other needs.", img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop", href: "/general-insurance" },
            ].map((c) => (
              <Link key={c.title} href={c.href} className="group rounded-[20px] overflow-hidden bg-white border border-slate-200 shadow-premium hover:shadow-premium-hover transition flex flex-col">
                <div className="aspect-[4/2.6] overflow-hidden bg-slate-100">
                  <img src={c.img} alt={c.title} loading="lazy" decoding="async" className="w-full h-full object-cover object-[50%_18%] group-hover:scale-[1.04] transition duration-500" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="font-semibold text-[#0B1D3A]">{c.title}</div>
                  <div className="text-[13.5px] text-slate-600 mt-1 leading-5 flex-1">{c.desc}</div>
                  <span className="inline-flex mt-3 text-[13px] font-semibold text-[#1E3A8A]">Learn more →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why PolicyBond */}
      <section className="bg-white py-10 sm:py-14 md:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 sm:gap-10 items-center">
          <div className="rounded-[16px] sm:rounded-[20px] overflow-hidden shadow-premium aspect-[4/3] bg-slate-100 order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?q=80&w=1000&auto=format&fit=crop" alt="Advisor" loading="lazy" decoding="async" className="w-full h-full object-cover object-[50%_18%]" />
          </div>
          <div className="order-1 lg:order-2">
            <SectionTitle kicker="WHY POLICYBOND" title="Insurance Should Be Easier to Understand" desc="We help you make sense of options, compare features clearly, and move forward with confidence." />
            <ul className="mt-6 space-y-3">
              {["Understand your needs", "Compare suitable protection options", "Explain policy features clearly", "Support you through the process", "Help with policy-related queries", "Provide ongoing assistance"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[14px] text-slate-700">
                  <span className="w-6 h-6 rounded-full bg-[#0B1D3A] text-white grid place-items-center text-[11px] shrink-0 mt-0.5">✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="inline-flex mt-6 bg-[#0B1D3A] text-white rounded-full px-7 py-3 text-[14px] font-semibold hover:bg-[#112B56] w-full sm:w-auto justify-center">
              Talk to PolicyBond
            </Link>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-[#0B1D3A] py-10 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-[11px] tracking-[0.16em] font-semibold text-[#C5A15B]">JOURNEY</div>
            <h2 className="text-white text-[22px] sm:text-[28px] md:text-[34px] font-bold mt-2" style={{ fontFamily: "var(--font-manrope)" }}>
              Your Insurance Journey, Simplified
            </h2>
            <p className="text-white/60 mt-2 text-[14px] sm:text-[14.5px]">Five clear steps to go from understanding your needs to staying protected.</p>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { n: "01", t: "Understand", d: "Your needs and priorities." },
              { n: "02", t: "Explore", d: "Review relevant insurance options." },
              { n: "03", t: "Compare", d: "Coverage, exclusions & conditions." },
              { n: "04", t: "Choose", d: "Select the policy that fits you." },
              { n: "05", t: "Stay Protected", d: "Ongoing policy-related support." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <div className="text-[#C5A15B] text-[12px] font-bold tracking-widest">{s.n}</div>
                <div className="text-white font-semibold mt-1">{s.t}</div>
                <div className="text-white/60 text-[13px] mt-1 leading-5">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Life Moments */}
      <section className="bg-white py-10 sm:py-14 md:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <SectionTitle kicker="LIFE STAGES" title="Every Life Stage Deserves the Right Protection" desc="From starting a family to planning for the future — align protection with milestones." />
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-4">
            {[
              { t: "Starting a family", img: "https://images.unsplash.com/photo-1609220136736-443140cffec6?q=80&w=800&auto=format&fit=crop" },
              { t: "Buying a home", img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop" },
              { t: "Starting a business", img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=800&auto=format&fit=crop" },
              { t: "Buying a vehicle", img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800&auto=format&fit=crop" },
              { t: "Planning healthcare", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop" },
              { t: "Preparing for the future", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" },
            ].map((c) => (
              <div key={c.t} className="relative rounded-2xl overflow-hidden aspect-[4/2.9] sm:aspect-[4/3] group">
                <img src={c.img} alt={c.t} loading="lazy" decoding="async" className="w-full h-full object-cover object-[50%_18%] group-hover:scale-[1.03] transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 p-5">
                  <div className="text-white font-semibold text-[15px]">{c.t}</div>
                  <div className="text-white/70 text-[12px] mt-1">Get guidance aligned to this milestone.</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory CTA + WhatsApp Inquiry Form */}
      <section className="bg-[#F8FAFC] py-10 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.05fr_0.95fr] gap-8 items-start">
          <div className="lg:sticky lg:top-[88px]">
            <div className="rounded-[20px] sm:rounded-[24px] bg-[#0B1D3A] p-6 sm:p-8 md:p-10 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 70% 30%, #C5A15B 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
              <div className="relative">
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3 py-1.5 text-[11px] tracking-wide text-white/90">
                  <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" /> Quick Response on WhatsApp
                </div>
                <h3 className="text-white text-[22px] sm:text-[26px] md:text-[30px] font-bold leading-tight mt-4" style={{ fontFamily: "var(--font-manrope)" }}>
                  Not Sure Which Insurance You Need?
                </h3>
                <p className="text-white/70 mt-3 text-[14px] sm:text-[14.5px] leading-6">Speak with our team and get guidance based on your priorities. Your inquiry goes directly to WhatsApp — we reply shortly at +91 98200 39882.</p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a href="https://wa.me/919820039882?text=Hello%20PolicyBond%2C%20I%20need%20guidance%20to%20choose%20the%20right%20insurance." target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white rounded-full px-6 py-3 text-[14px] font-semibold hover:bg-[#20bd5a] w-full sm:w-auto">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.9 9.9 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.8 9.8 0 0 0-2.86-6.99Z"/></svg>
                    Chat on WhatsApp
                  </a>
                  <a href="tel:+919820039882" className="inline-flex items-center justify-center gap-2 bg-white text-[#0B1D3A] rounded-full px-6 py-3 text-[14px] font-semibold hover:bg-slate-100 w-full sm:w-auto">
                    Call +91 98200 39882
                  </a>
                </div>
                <p className="text-white/40 text-[11px] mt-3">Insurance subject to insurer terms & exclusions.</p>
              </div>
            </div>
            <div className="mt-6 hidden lg:grid grid-cols-2 gap-3">
              {[
                { t: "2-min inquiry", d: "Short form, instant WhatsApp" },
                { t: "No spam", d: "Only insurance assistance" },
                { t: "Expert callback", d: "Guidance by PolicyBond" },
                { t: "Pan-India support", d: "Mumbai-based, India-wide" },
              ].map(c=> <div key={c.t} className="rounded-2xl border border-slate-200 bg-white p-4"><div className="font-semibold text-[#0B1D3A] text-[13px]">{c.t}</div><div className="text-[12px] text-slate-500 mt-1">{c.d}</div></div>)}
            </div>
          </div>
          <InquiryForm source="Home Page - Advisory Section" title="Request a Consultation via WhatsApp" subtitle="Fill details — opens in WhatsApp to send directly to PolicyBond." />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-10 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 sm:gap-10">
          <div>
            <SectionTitle kicker="FAQ" title="Common Questions" desc="Clear, compliant answers to help you understand insurance better." />
            <Link href="/resources" className="inline-flex mt-4 text-[13px] font-semibold text-[#1E3A8A]">
              Explore Guides →
            </Link>
          </div>
          <div className="space-y-3">
            {[
              { q: "What types of insurance can I explore through PolicyBond?", a: "Life, health, motor and general insurance solutions through licensed insurers — with guidance to compare options." },
              { q: "How do I choose the right insurance?", a: "We help you assess needs, compare coverage, check exclusions and review terms before you decide." },
              { q: "What factors should I consider before buying a policy?", a: "Coverage, premium, duration, exclusions, eligibility, limits and renewal terms — all dependent on insurer wording." },
              { q: "Can I get assistance with policy-related queries?", a: "Yes — our team provides ongoing assistance for policy-related queries and service requests." },
              { q: "How can I request insurance assistance?", a: "Call +91 98200 39882 or use the contact form. We'll connect you with the right guidance." },
            ].map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-premium">
                <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-medium text-[#0B1D3A] text-[14px] sm:text-[14.5px]">
                  {f.q}
                  <span className="w-7 h-7 rounded-full border border-slate-200 grid place-items-center shrink-0 group-open:rotate-45 transition text-sm">+</span>
                </summary>
                <p className="text-[13.5px] leading-6 text-slate-600 mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
