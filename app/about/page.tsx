import { PageHero, CTASection, SectionTitle } from "@/components/UI";
import Link from "next/link";
export const metadata = { title: "About Us | PolicyBond Insurance Marketing Pvt Ltd" };
export default function About(){
  return <>
    <PageHero kicker="ABOUT POLICYBOND" title="Insurance Guidance Built Around People" desc="Policybond Insurance Marketing Pvt Ltd is a customer-focused insurance marketing and assistance business based in Mumbai — helping individuals and families understand and explore life, health, motor and general insurance solutions." cta={{label:"Start a Conversation", href:"/contact"}} image="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1000&auto=format&fit=crop" imageAlt="Insurance consultation" />
    <section className="bg-white py-14"><div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
      <div><SectionTitle kicker="WHO WE ARE" title="Customer-focused, Mumbai-based assistance" desc="We operate as an insurance marketing partner — listening to your priorities, explaining options transparently, and supporting you through the process. We do not invent credentials; we earn trust through clarity and consistency." />
        <div className="mt-6 rounded-2xl border border-slate-200 p-5 bg-slate-50"><div className="text-[13px] font-semibold text-[#0B1D3A]">Our Philosophy</div><p className="text-[13.5px] text-slate-600 mt-2 leading-6">Protection should be understandable, transparent and aligned with real-life needs.</p></div>
      </div>
      <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100 shadow-premium"><img src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?q=80&w=1000&auto=format&fit=crop" alt="Team" className="w-full h-full object-cover"/></div>
    </div></section>
    <section className="bg-[#F8FAFC] py-14"><div className="max-w-[1280px] mx-auto px-6"><SectionTitle kicker="OUR APPROACH" title="Listen. Understand. Guide. Support." />
      <div className="mt-8 grid md:grid-cols-4 gap-4">
        {[
          {t:"Listen",d:"We start by hearing your goals."},
          {t:"Understand",d:"We assess your responsibilities."},
          {t:"Guide",d:"We explain suitable options."},
          {t:"Support",d:"We stay for the long term."},
        ].map(c=> <div key={c.t} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-premium"><div className="w-10 h-10 rounded-xl bg-[#0B1D3A] text-white grid place-items-center font-bold">{c.t[0]}</div><div className="font-semibold mt-3 text-[#0B1D3A]">{c.t}</div><div className="text-[13px] text-slate-600 mt-1">{c.d}</div></div>)}
      </div>
    </div></section>
    <section className="bg-white py-14"><div className="max-w-[1280px] mx-auto px-6"><SectionTitle kicker="OUR VALUES" title="What guides every conversation" />
      <div className="mt-6 grid md:grid-cols-3 lg:grid-cols-6 gap-4">
        {["Transparency","Integrity","Customer Focus","Responsibility","Clarity","Long-Term Relationships"].map(v=> <div key={v} className="rounded-2xl border border-slate-200 p-5 text-center bg-white"><div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 mx-auto grid place-items-center text-[12px]">◆</div><div className="text-[13.5px] font-semibold mt-3 text-[#0B1D3A]">{v}</div></div>)}
      </div>
      <div className="mt-8 rounded-2xl overflow-hidden border border-slate-200 grid md:grid-cols-2">
        <img src="https://images.unsplash.com/photo-1524634126442-357e5eac3c14?q=80&w=800&auto=format&fit=crop" alt="Mumbai" className="w-full h-full object-cover min-h-[240px]"/>
        <div className="p-8 bg-[#0B1D3A] text-white flex flex-col justify-center"><div className="text-[#C5A15B] text-[11px] tracking-[0.16em] font-semibold">MUMBAI PRESENCE</div><h3 className="text-[22px] font-bold mt-2" style={{fontFamily:"var(--font-manrope)"}}>Rooted in Mumbai. Assisting across India.</h3><p className="text-white/70 text-[14px] mt-2 leading-6">Visit or connect remotely — our team is available for personalised guidance.</p><Link href="/contact" className="mt-4 inline-flex bg-white text-[#0B1D3A] rounded-full px-6 py-2.5 text-[13px] font-semibold w-fit">Contact Team</Link></div>
      </div>
    </div></section>
    <CTASection/>
  </>;
}
