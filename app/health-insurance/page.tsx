import { PageHero, CTASection, SectionTitle } from "@/components/UI";
import InquiryForm from "@/components/InquiryForm";
export const metadata={title:"Health Insurance | PolicyBond"};
export default function Page(){
  return <>
    <PageHero kicker="HEALTH INSURANCE" title="Be Better Prepared for Healthcare Costs" desc="Health insurance helps you prepare financially for medical expenses. We help you compare options, check coverage details and understand exclusions." cta={{label:"Explore Health Insurance", href:"/contact"}} image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop" imageAlt="Healthcare" />
    <section className="bg-white py-14"><div className="max-w-[1280px] mx-auto px-6">
      <SectionTitle kicker="SOLUTIONS" title="Solutions by need" />
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {["Individual Health Insurance","Family Health Insurance","Senior Citizen Protection","Critical Illness Protection","Top-Up / Additional Protection","Group Health Needs"].map(t=> <div key={t} className="rounded-2xl border border-slate-200 p-6 bg-white"><div className="font-semibold text-[#0B1D3A]">{t}</div><div className="text-[13px] text-slate-600 mt-2">Coverage as per insurer product & policy wording.</div></div>)}
      </div>
    </div></section>
    <section className="bg-[#F8FAFC] py-14"><div className="max-w-[1280px] mx-auto px-6">
      <SectionTitle kicker="COVERAGE" title="Coverage explained" desc="Actual coverage depends on the policy wording. Review carefully before buying." />
      <div className="mt-8 grid md:grid-cols-4 gap-4">
        {["Hospitalisation","Pre/Post Hospitalisation","Day-care Procedures","Network Hospitals","Policy Limits","Waiting Periods","Exclusions","Renewal Terms"].map(c=> <div key={c} className="rounded-2xl bg-white border border-slate-200 p-5"><div className="w-8 h-8 rounded-lg bg-[#0B1D3A] text-white grid place-items-center text-xs">✓</div><div className="font-medium mt-3 text-[14px] text-[#0B1D3A]">{c}</div></div>)}
      </div>
      <div className="mt-8 rounded-2xl bg-[#0B1D3A] text-white p-6 md:p-8">
        <div className="font-semibold">Health Insurance Checklist</div>
        <div className="mt-4 grid md:grid-cols-2 gap-2 text-[13.5px] text-white/80">
          {["Sum insured","Waiting periods","Exclusions","Room-rent limits","Network hospitals","Renewal conditions","Claim process"].map(x=> <div key={x} className="flex gap-2"><span className="text-[#C5A15B]">•</span>{x}</div>)}
        </div>
      </div>
    </div></section>
    <section className="bg-white py-10 sm:py-14 border-t border-slate-100"><div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
      <div className="lg:sticky lg:top-[88px]">
        <SectionTitle kicker="INQUIRE" title="Request Health Insurance Guidance on WhatsApp" desc="Share your family size, existing cover & budget — inquiry goes straight to WhatsApp for quick assistance." />
        <ul className="mt-6 space-y-3">
          {["Compare sum insured, waiting periods & exclusions","Network hospitals & room-rent limits explained","Family / individual / senior cover options","Renewal & claim process guidance"].map(t=> <li key={t} className="flex gap-3 text-[14px] text-slate-700"><span className="w-6 h-6 rounded-full bg-[#0B1D3A] text-white grid place-items-center text-[11px] shrink-0 mt-0.5">✓</span>{t}</li>)}
        </ul>
      </div>
      <InquiryForm defaultProduct="Health Insurance" source="Health Insurance Page" />
    </div></section>
    <CTASection/>
  </>;
}
