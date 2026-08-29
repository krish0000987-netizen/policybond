import { PageHero, CTASection, SectionTitle } from "@/components/UI";
import InquiryForm from "@/components/InquiryForm";
export const metadata = { title: "Life Insurance | PolicyBond" };
export default function Page(){
  return <>
    <PageHero kicker="LIFE INSURANCE" title="Protect Tomorrow With Confidence" desc="Life insurance helps prepare financially for responsibilities, future goals and unforeseen events. We help you review needs and explore suitable options." cta={{label:"Discuss Life Insurance Needs", href:"/contact"}} image="https://images.unsplash.com/photo-1609220136736-443140cffec6?q=80&w=1000&auto=format&fit=crop" imageAlt="Family financial planning" />
    <section className="bg-white py-14"><div className="max-w-[1280px] mx-auto px-6">
      <SectionTitle kicker="NEEDS" title="Explore Life Insurance Needs" desc="Every family's priorities differ. Review categories to align protection with goals." />
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {[
          {t:"Family Protection",d:"Cover to support loved ones."},
          {t:"Income Protection",d:"Help for income continuity."},
          {t:"Long-Term Financial Planning",d:"Align with future stages."},
          {t:"Future Goals",d:"Milestones and aspirations."},
          {t:"Child Education Planning",d:"Prepare for education needs."},
          {t:"Retirement Planning",d:"Support later years."},
        ].map(c=> <div key={c.t} className="rounded-2xl border border-slate-200 p-6 bg-white shadow-premium"><div className="font-semibold text-[#0B1D3A]">{c.t}</div><div className="text-[13.5px] text-slate-600 mt-2 leading-6">{c.d}</div><div className="text-[11px] text-slate-400 mt-3">Benefits as per policy wording.</div></div>)}
      </div>
    </div></section>
    <section className="bg-[#F8FAFC] py-14"><div className="max-w-[1280px] mx-auto px-6">
      <SectionTitle kicker="HOW IT WORKS" title="How the process works" />
      <div className="mt-6 grid md:grid-cols-5 gap-4">
        {["Understand your goals","Assess protection needs","Explore suitable products","Review policy terms","Make an informed decision"].map((t,i)=> <div key={t} className="rounded-2xl bg-white border border-slate-200 p-5"><div className="text-[#C5A15B] font-bold text-sm">0{i+1}</div><div className="text-[13.5px] font-medium mt-2 text-[#0B1D3A]">{t}</div></div>)}
      </div>
      <div className="mt-8 rounded-2xl bg-white border border-slate-200 p-6">
        <div className="font-semibold text-[#0B1D3A]">Important things to review</div>
        <div className="mt-3 flex flex-wrap gap-2">{["Coverage","Premium","Policy duration","Exclusions","Eligibility","Benefits","Terms and conditions"].map(x=> <span key={x} className="px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-[12.5px] text-slate-700">{x}</span>)}</div>
        <p className="text-[12px] text-slate-500 mt-3">Avoid expecting guaranteed returns — benefits depend on product type and insurer terms.</p>
      </div>
    </div></section>
    <section className="bg-white py-10 sm:py-14 border-t border-slate-100"><div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
      <div className="lg:sticky lg:top-[88px]">
        <SectionTitle kicker="INQUIRE" title="Request Life Insurance Guidance on WhatsApp" desc="Tell us your family protection needs — your inquiry opens directly in WhatsApp for instant follow-up by PolicyBond." />
        <ul className="mt-6 space-y-3">
          {["Family cover & income protection review","Explain policy features & exclusions clearly","Compare suitable options from licensed insurers","Ongoing support after purchase"].map(t=> <li key={t} className="flex gap-3 text-[14px] text-slate-700"><span className="w-6 h-6 rounded-full bg-[#0B1D3A] text-white grid place-items-center text-[11px] shrink-0 mt-0.5">✓</span>{t}</li>)}
        </ul>
        <div className="mt-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-[#25D366] text-white grid place-items-center shrink-0"><svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.9 9.9 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.8 9.8 0 0 0-2.86-6.99Z"/></svg></span>
          <div className="text-sm"><div className="font-semibold text-[#0B1D3A]">Chat on WhatsApp</div><div className="text-slate-600 text-[13px]">Fastest way — we reply shortly at +91 98200 39882</div></div>
        </div>
      </div>
      <InquiryForm defaultProduct="Life Insurance" source="Life Insurance Page" />
    </div></section>
    <CTASection/>
  </>;
}
