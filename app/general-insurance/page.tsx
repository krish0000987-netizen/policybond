import { PageHero, CTASection, SectionTitle } from "@/components/UI";
import InquiryForm from "@/components/InquiryForm";
export const metadata={title:"General Insurance | PolicyBond"};
export default function Page(){
  return <>
    <PageHero kicker="GENERAL INSURANCE" title="Protection Beyond Life, Health & Motor" desc="Explore general insurance options for homes, travel, business, property and other needs — based on available offerings and insurer terms." cta={{label:"Discuss Your Requirement", href:"/contact"}} image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop" imageAlt="Property and business" />
    <section className="bg-white py-14"><div className="max-w-[1280px] mx-auto px-6">
      <SectionTitle kicker="CATEGORIES" title="General insurance categories" />
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {[
          {t:"Home Insurance",d:"Protect your residence and belongings.",img:"https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop"},
          {t:"Travel Insurance",d:"Cover travel-related uncertainties.",img:"https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=800&auto=format&fit=crop"},
          {t:"Business Insurance",d:"Safeguard business risks.",img:"https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=800&auto=format&fit=crop"},
          {t:"Property Protection",d:"Protection for valuable property.",img:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop"},
          {t:"Personal Accident",d:"Support for accidental events.",img:"https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop"},
          {t:"Other General Needs",d:"Tell us your specific requirement.",img:"https://images.unsplash.com/photo-1551836022-deb4988cc6c0?q=80&w=800&auto=format&fit=crop"},
        ].map(c=> <div key={c.t} className="rounded-2xl overflow-hidden border border-slate-200 bg-white"><img src={c.img} alt={c.t} className="w-full h-40 object-cover"/><div className="p-5"><div className="font-semibold text-[#0B1D3A]">{c.t}</div><div className="text-[13px] text-slate-600 mt-1">{c.d}</div></div></div>)}
      </div>
      <div className="mt-8 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6">
        <div className="font-semibold text-[#0B1D3A]">Protection planning</div><p className="text-[13.5px] text-slate-600 mt-2 leading-6">Identify valuable assets, assess potential risks, and review which general insurance options may help — all subject to insurer terms and availability.</p>
      </div>
    </div></section>
    <section className="bg-white py-10 sm:py-14 border-t border-slate-100"><div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
      <div className="lg:sticky lg:top-[88px]">
        <SectionTitle kicker="INQUIRE" title="Request General Insurance Guidance on WhatsApp" desc="Home, travel, business or property — describe your asset & risk, inquiry goes directly to WhatsApp." />
        <ul className="mt-6 space-y-3">
          {["Home & property protection review","Travel & business cover options","Assess risks & suitable coverage","Add-ons and terms explained clearly"].map(t=> <li key={t} className="flex gap-3 text-[14px] text-slate-700"><span className="w-6 h-6 rounded-full bg-[#0B1D3A] text-white grid place-items-center text-[11px] shrink-0 mt-0.5">✓</span>{t}</li>)}
        </ul>
      </div>
      <InquiryForm defaultProduct="General Insurance" source="General Insurance Page" />
    </div></section>
    <CTASection/>
  </>;
}
