import { PageHero, CTASection, SectionTitle } from "@/components/UI";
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
    <CTASection/>
  </>;
}
