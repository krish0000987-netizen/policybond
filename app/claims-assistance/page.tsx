import { PageHero, CTASection, SectionTitle } from "@/components/UI";
import InquiryForm from "@/components/InquiryForm";
export const metadata={title:"Claims Assistance | PolicyBond"};
export default function Page(){
  return <>
    <PageHero kicker="CLAIMS ASSISTANCE" title="Support When You Need It Most" desc="An empathetic, step-by-step guide to understanding the claim process — with help preparing documents and communicating with the insurer." cta={{label:"Need Help Understanding the Claim Process?", href:"/contact"}} image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" imageAlt="Support" />
    <section className="bg-white py-14"><div className="max-w-[1280px] mx-auto px-6">
      <SectionTitle kicker="JOURNEY" title="The claims journey" desc="Each insurer follows its own process. Below is a generic overview." />
      <div className="mt-8 grid md:grid-cols-5 gap-4">
        {[
          {n:"01", t:"Inform", d:"Notify the relevant insurer per policy procedure."},
          {n:"02", t:"Documents", d:"Prepare documents requested by insurer."},
          {n:"03", t:"Submission", d:"Submit claim via appropriate channel."},
          {n:"04", t:"Review", d:"Insurer reviews per policy terms."},
          {n:"05", t:"Resolution", d:"Insurer communicates decision."},
        ].map(s=> <div key={s.n} className="rounded-2xl border border-slate-200 p-5 bg-white"><div className="text-[#C5A15B] font-bold text-sm">{s.n}</div><div className="font-semibold text-[#0B1D3A] mt-1">{s.t}</div><div className="text-[13px] text-slate-600 mt-1 leading-5">{s.d}</div></div>)}
      </div>
      <div className="mt-6 rounded-2xl bg-red-50 border border-red-200 p-5">
        <div className="text-[13px] font-semibold text-red-800">Important disclosure</div>
        <p className="text-[13px] text-red-700 mt-1 leading-6">PolicyBond does not guarantee claim approval or settlement. Claims are subject to the applicable insurer&apos;s policy terms, conditions, exclusions and assessment.</p>
      </div>
      <div className="mt-8 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6">
        <div className="font-semibold text-[#0B1D3A]">Documents checklist (generic examples)</div>
        <div className="mt-3 flex flex-wrap gap-2">{["Policy details","Claim form","Identity documents","Bills","Medical documents","Repair estimates","Other documents requested by insurer"].map(x=> <span key={x} className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[12.5px]">{x}</span>)}</div>
      </div>
    </div></section>
    <section className="bg-white py-10 sm:py-14 border-t border-slate-100"><div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
      <div className="lg:sticky lg:top-[88px]">
        <SectionTitle kicker="INQUIRE" title="Need Help with a Claim? WhatsApp Us" desc="Describe your claim situation — your inquiry opens directly in WhatsApp for step-by-step guidance on process & documents." />
        <div className="mt-4 rounded-xl bg-red-50 border border-red-200 p-4 text-[12.5px] leading-5 text-red-700">Claims are subject to insurer&apos;s policy terms & assessment. PolicyBond does not guarantee claim approval/settlement — we assist with understanding the process.</div>
      </div>
      <InquiryForm defaultProduct="Claims Assistance" source="Claims Assistance Page" title="Claim Assistance Inquiry via WhatsApp" />
    </div></section>
    <CTASection/>
  </>;
}
