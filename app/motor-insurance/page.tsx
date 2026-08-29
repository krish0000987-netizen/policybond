import { PageHero, CTASection, SectionTitle } from "@/components/UI";
import InquiryForm from "@/components/InquiryForm";
import Link from "next/link";
export const metadata={title:"Motor Insurance | PolicyBond"};
export default function Page(){
  return <>
    <PageHero kicker="MOTOR INSURANCE" title="Protect Every Journey" desc="Motor insurance offers financial and legal protection for vehicles. Compare comprehensive vs third-party cover and review add-ons as applicable." cta={{label:"Get Renewal Assistance", href:"/contact"}} image="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000&auto=format&fit=crop" imageAlt="Premium car" />
    <section className="bg-white py-14"><div className="max-w-[1280px] mx-auto px-6">
      <SectionTitle kicker="SOLUTIONS" title="Motor Insurance Solutions" />
      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {["Car Insurance","Two-Wheeler Insurance","Comprehensive Protection","Third-Party Cover","Own Damage Protection","Add-On Options"].map(t=> <div key={t} className="rounded-2xl border border-slate-200 p-6 bg-white"><div className="font-semibold text-[#0B1D3A]">{t}</div><div className="text-[13px] text-slate-500 mt-2">Availability depends on insurer and product. Check policy wording.</div></div>)}
      </div>
      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 p-6 bg-white"><div className="font-semibold text-[#0B1D3A]">Third-Party Insurance</div><p className="text-[13.5px] text-slate-600 mt-2 leading-6">Covers liability towards third party as per law and policy terms. Scope and limits depend on insurer wording.</p></div>
        <div className="rounded-2xl border border-[#0B1D3A] p-6 bg-[#0B1D3A] text-white"><div className="font-semibold">Comprehensive Insurance</div><p className="text-[13.5px] text-white/70 mt-2 leading-6">Covers third-party liability plus own damage subject to terms, exclusions and add-ons. Exact coverage varies by insurer.</p><span className="inline-flex mt-3 text-xs bg-white text-[#0B1D3A] rounded-full px-3 py-1 font-semibold">Recommended to compare</span></div>
      </div>
      <div className="mt-8 rounded-2xl bg-amber-50 border border-amber-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div><div className="font-semibold text-[#0B1D3A]">Don’t Let Your Policy Renewal Become an Afterthought</div><p className="text-[13.5px] text-slate-600 mt-1">Get reminders and guidance to renew on time.</p></div>
        <Link href="/contact" className="bg-[#0B1D3A] text-white rounded-full px-6 py-2.5 text-[13px] font-semibold shrink-0">Get Renewal Assistance</Link>
      </div>
    </div></section>
    <section className="bg-white py-10 sm:py-14 border-t border-slate-100"><div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
      <div className="lg:sticky lg:top-[88px]">
        <SectionTitle kicker="INQUIRE" title="Request Motor Insurance Guidance on WhatsApp" desc="Car or two-wheeler, renewal or new policy — send details on WhatsApp and get renewal assistance instantly." />
        <ul className="mt-6 space-y-3">
          {["Comprehensive vs third-party comparison","Own damage & add-on options","Renewal reminders & on-time renewal","Claims process support"].map(t=> <li key={t} className="flex gap-3 text-[14px] text-slate-700"><span className="w-6 h-6 rounded-full bg-[#0B1D3A] text-white grid place-items-center text-[11px] shrink-0 mt-0.5">✓</span>{t}</li>)}
        </ul>
      </div>
      <InquiryForm defaultProduct="Motor Insurance" source="Motor Insurance Page" />
    </div></section>
    <CTASection/>
  </>;
}
