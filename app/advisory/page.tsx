import { PageHero, CTASection, SectionTitle } from "@/components/UI";
import Link from "next/link";
export const metadata={title:"Insurance Planning & Advisory | PolicyBond"};
export default function Page(){
  return <>
    <PageHero kicker="ADVISORY" title="Make Insurance Decisions With Greater Clarity" desc="We help you think through needs, compare options and review policy details — so your decision is informed and aligned with your life." cta={{label:"Request an Insurance Review", href:"/contact"}} image="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1000&auto=format&fit=crop" imageAlt="Advisory discussion" />
    <section className="bg-white py-14"><div className="max-w-[1280px] mx-auto px-6">
      <SectionTitle kicker="APPROACH" title="Our advisory approach" />
      <div className="mt-8 grid md:grid-cols-6 gap-3">
        {["Understand","Analyse","Explain","Compare","Decide","Support"].map((t,i)=> <div key={t} className="rounded-2xl bg-[#0B1D3A] text-white p-5 text-center"><div className="text-[#C5A15B] font-bold">0{i+1}</div><div className="font-semibold mt-1 text-sm">{t}</div></div>)}
      </div>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 p-6 bg-white"><div className="font-semibold text-[#0B1D3A]">What we help you think about</div><ul className="mt-3 space-y-2 text-[13.5px] text-slate-600">{["Family responsibilities","Healthcare needs","Assets","Financial goals","Existing policies","Coverage gaps","Renewal requirements"].map(x=> <li key={x} className="flex gap-2"><span className="text-[#1E3A8A]">•</span>{x}</li>)}</ul></div>
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6"><div className="font-semibold text-[#0B1D3A]">Insurance Health Check</div><p className="text-[13.5px] text-slate-600 mt-2 leading-6">A structured review of current policies to spot overlaps, gaps and renewal timelines — with clear next steps.</p><Link href="/contact" className="inline-flex mt-4 bg-[#0B1D3A] text-white rounded-full px-6 py-2.5 text-[13px] font-semibold">Request Review</Link>
        <p className="text-[11px] text-slate-500 mt-3">PolicyBond does not act as insurer/broker/claims administrator unless appropriately authorised. We provide marketing and assistance.</p></div>
      </div>
    </div></section>
    <CTASection/>
  </>;
}
