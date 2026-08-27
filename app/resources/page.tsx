"use client";
import { useState } from "react";
import { SectionTitle, CTASection } from "@/components/UI";
import Link from "next/link";

const articles = [
  { cat:"Health Insurance", title:"How to Choose the Right Health Insurance", img:"https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop" },
  { cat:"Life Insurance", title:"Term Insurance vs Other Life Insurance Options", img:"https://images.unsplash.com/photo-1609220136736-443140cffec6?q=80&w=800&auto=format&fit=crop" },
  { cat:"Motor Insurance", title:"What to Check Before Renewing Motor Insurance", img:"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800&auto=format&fit=crop" },
  { cat:"Insurance Basics", title:"Understanding Insurance Exclusions", img:"https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=800&auto=format&fit=crop" },
  { cat:"Claims", title:"What Documents Are Commonly Required During a Claim?", img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" },
  { cat:"Policy Renewal", title:"A Simple Checklist for Policy Renewal", img:"https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop" },
];

export default function Resources(){
  const [q,setQ]=useState(""); const [cat,setCat]=useState("All");
  const cats=["All","Life Insurance","Health Insurance","Motor Insurance","General Insurance","Claims","Policy Renewal","Insurance Basics"];
  const filtered=articles.filter(a=> (cat==="All"||a.cat===cat) && a.title.toLowerCase().includes(q.toLowerCase()));
  return <>
    <section className="bg-[#0B1D3A] text-white py-12">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-3xl">
          <div className="text-[11px] tracking-[0.16em] font-semibold text-[#C5A15B]">RESOURCES</div>
          <h1 className="text-[32px] md:text-[44px] font-bold mt-2 leading-tight" style={{fontFamily:"var(--font-manrope)"}}>Insurance, Explained Simply</h1>
          <p className="text-white/70 mt-3 text-[15px]">A knowledge hub to help you understand insurance better — coverage, exclusions, renewals and claims.</p>
        </div>
        <div className="mt-6 flex flex-col md:flex-row gap-3">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search guides..." className="flex-1 max-w-md rounded-full px-5 py-3 text-[14px] text-slate-900 bg-white outline-none"/>
          <div className="flex gap-2 overflow-auto no-scrollbar pb-1">
            {cats.map(c=> <button key={c} onClick={()=>setCat(c)} className={`px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap border ${cat===c?"bg-white text-[#0B1D3A] border-white":"bg-white/10 text-white border-white/20 hover:bg-white/15"}`}>{c}</button>)}
          </div>
        </div>
      </div>
    </section>
    <section className="bg-[#F8FAFC] py-10"><div className="max-w-[1280px] mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-6">
        {filtered.map(a=>(
          <div key={a.title} className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-premium">
            <img src={a.img} alt={a.title} className="w-full h-44 object-cover"/>
            <div className="p-5">
              <div className="text-[11px] tracking-wide font-semibold text-[#1E3A8A]">{a.cat.toUpperCase()}</div>
              <div className="font-semibold text-[#0B1D3A] mt-1 leading-tight">{a.title}</div>
              <div className="text-[13px] text-slate-600 mt-2">Practical, easy-to-understand explanation. Coverage always depends on policy wording.</div>
              <Link href="/contact" className="inline-flex mt-3 text-[13px] font-semibold text-[#1E3A8A]">Read more →</Link>
            </div>
          </div>
        ))}
      </div>
      {filtered.length===0 && <div className="text-center py-12 text-slate-500">No guides match your search.</div>}
    </div></section>
  </>;
}
