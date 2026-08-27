"use client";
import { useState } from "react";

export default function Contact(){
  const [sent,setSent]=useState(false);
  return <>
    <section className="bg-[#F8FAFC] border-b border-slate-100">
      <div className="max-w-[1280px] mx-auto px-6 py-10 md:py-14 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <div className="text-[11px] tracking-[0.16em] font-semibold text-[#1E3A8A]">CONTACT</div>
          <h1 className="text-[32px] md:text-[44px] font-bold leading-tight text-[#0B1D3A]" style={{fontFamily:"var(--font-manrope)"}}>Let’s Talk About Your Insurance Needs</h1>
          <p className="mt-3 text-slate-600 text-[15px] leading-6">Policybond Insurance Marketing Pvt Ltd • Mumbai, Maharashtra • <a href="tel:+919820039882" className="font-semibold text-[#0B1D3A]">+91 98200 39882</a></p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-5"><div className="text-[11px] tracking-wide font-semibold text-slate-500">CALL US</div><a href="tel:+919820039882" className="font-semibold text-[#0B1D3A]">+91 98200 39882</a></div>
            <div className="rounded-2xl bg-white border border-slate-200 p-5"><div className="text-[11px] tracking-wide font-semibold text-slate-500">LOCATION</div><div className="font-semibold text-[#0B1D3A] text-sm">Mumbai, Maharashtra, India</div></div>
          </div>
          <p className="text-[12px] text-slate-400 mt-4">Business hours will be updated when provided. Maps embed will be added once exact address is shared.</p>
        </div>
        <div className="bg-white rounded-[20px] border border-slate-200 shadow-premium p-6 md:p-7">
          <div className="font-semibold text-[#0B1D3A] text-lg">Request Assistance</div>
          <p className="text-[13px] text-slate-500 mt-1">We’ll get back to you based on your preferred contact time.</p>
          {sent ? (
            <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center">
              <div className="text-emerald-700 font-semibold">Thank you!</div>
              <div className="text-sm text-emerald-700/80 mt-1">Your request has been received. Our team will contact you shortly at +91 98200 39882.</div>
            </div>
          ) : (
            <form onSubmit={e=>{e.preventDefault(); setSent(true);}} className="mt-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-medium text-slate-700">Full Name*</label><input required placeholder="Your name" className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#0B1D3A]"/></div>
                <div><label className="text-[12px] font-medium text-slate-700">Mobile Number*</label><input required placeholder="+91 9XXXX XXXXX" className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#0B1D3A]"/></div>
              </div>
              <div><label className="text-[12px] font-medium text-slate-700">Email</label><input type="email" placeholder="you@example.com" className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#0B1D3A]"/></div>
              <div className="grid md:grid-cols-2 gap-4">
                <div><label className="text-[12px] font-medium text-slate-700">Insurance Requirement</label>
                  <select className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white">
                    <option>Life Insurance</option><option>Health Insurance</option><option>Motor Insurance</option><option>General Insurance</option><option>Advisory / Review</option><option>Claims Assistance</option>
                  </select></div>
                <div><label className="text-[12px] font-medium text-slate-700">Existing Policy?</label>
                  <select className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm bg-white"><option>No</option><option>Yes</option></select></div>
              </div>
              <div><label className="text-[12px] font-medium text-slate-700">Preferred Contact Time</label><input placeholder="e.g., Tomorrow 11am–1pm" className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"/></div>
              <div><label className="text-[12px] font-medium text-slate-700">Message</label><textarea rows={3} placeholder="Tell us briefly about your need..." className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"/></div>
              <button type="submit" className="w-full bg-[#0B1D3A] text-white rounded-full py-3.5 font-semibold hover:bg-[#112B56]">Request Assistance</button>
              <p className="text-[11px] text-slate-400 text-center">By submitting, you agree to be contacted about insurance assistance. Insurance subject to insurer terms.</p>
            </form>
          )}
        </div>
      </div>
    </section>
    <section className="bg-white py-10"><div className="max-w-[1280px] mx-auto px-6">
      <div className="rounded-2xl bg-[#0B1D3A] text-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div><div className="font-bold text-lg">Prefer to talk directly?</div><div className="text-white/70 text-sm mt-1">Our team is available for a quick, clear conversation.</div></div>
        <a href="tel:+919820039882" className="bg-white text-[#0B1D3A] rounded-full px-7 py-3 font-semibold">Call +91 98200 39882</a>
      </div>
    </div></section>
  </>;
}
