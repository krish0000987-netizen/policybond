import InquiryForm from "@/components/InquiryForm";

export const metadata = { title: "Contact | PolicyBond" };

export default function Contact(){
  return <>
    <section className="bg-[#F8FAFC] border-b border-slate-100">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-10 md:py-14 grid lg:grid-cols-2 gap-6 sm:gap-8 items-start">
        <div className="lg:sticky lg:top-[88px]">
          <div className="text-[11px] tracking-[0.16em] font-semibold text-[#1E3A8A]">CONTACT</div>
          <h1 className="text-[28px] sm:text-[32px] md:text-[44px] font-bold leading-[1.05] tracking-tight text-[#0B1D3A]" style={{fontFamily:"var(--font-manrope)"}}>Let’s Talk About Your Insurance Needs</h1>
          <p className="mt-3 text-slate-600 text-[14px] sm:text-[15px] leading-6">Policybond Insurance Marketing Pvt Ltd • Mumbai, Maharashtra • <a href="tel:+919820039882" className="font-semibold text-[#0B1D3A]">+91 98200 39882</a></p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a href="https://wa.me/919820039882?text=Hello%20PolicyBond%2C%20I%20need%20insurance%20assistance." target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-[#25D366] text-white p-5 flex items-center gap-3 hover:bg-[#20bd5a] transition">
              <span className="w-10 h-10 rounded-full bg-white grid place-items-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366"><path d="M19.05 4.94A9.91 9.91 0 0 0 12.04 2C6.59 2 2.18 6.41 2.18 11.86c0 1.74.45 3.43 1.31 4.93L2 22l5.35-1.4a9.8 9.8 0 0 0 4.69 1.19h.01c5.45 0 9.86-4.41 9.86-9.86a9.78 9.78 0 0 0-2.86-6.99Z"/></svg>
              </span>
              <div>
                <div className="text-[11px] tracking-wide font-semibold opacity-90">WHATSAPP US</div>
                <div className="font-bold text-[14px]">+91 98200 39882</div>
                <div className="text-[11px] opacity-90">Fastest response</div>
              </div>
            </a>
            <a href="tel:+919820039882" className="rounded-2xl bg-white border border-slate-200 p-5 flex items-center gap-3 hover:border-[#0B1D3A]/20 transition">
              <span className="w-10 h-10 rounded-full bg-[#0B1D3A] text-white grid place-items-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.7 19.7 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.4 3a2 2 0 0 1-.6 1.7l-1.5 1.5a16 16 0 0 0 6 6l1.5-1.5a2 2 0 0 1 1.7-.6l3 .4A2 2 0 0 1 22 16.9z"/></svg>
              </span>
              <div>
                <div className="text-[11px] tracking-wide font-semibold text-slate-500">CALL US</div>
                <div className="font-bold text-[#0B1D3A] text-[14px]">+91 98200 39882</div>
                <div className="text-[11px] text-slate-500">Mon–Sat • by appointment</div>
              </div>
            </a>
          </div>
          <div className="mt-4 rounded-2xl bg-white border border-slate-200 p-5">
            <div className="text-[11px] tracking-wide font-semibold text-slate-500">LOCATION</div>
            <div className="font-semibold text-[#0B1D3A] text-sm mt-1">Mumbai, Maharashtra, India</div>
            <div className="text-[13px] text-slate-600 mt-1">Professional insurance assistance across India.</div>
          </div>
          <p className="text-[12px] text-slate-400 mt-4">Business hours will be updated when provided. Maps embed will be added once exact address is shared.</p>
        </div>
        <InquiryForm source="Contact Page" defaultProduct="Life Insurance" title="Request Assistance via WhatsApp" subtitle="Your inquiry goes straight to WhatsApp — review & send in one tap. We reply quickly." />
      </div>
    </section>
    <section className="bg-white py-8 sm:py-10"><div className="max-w-[1280px] mx-auto px-4 sm:px-6">
      <div className="rounded-2xl bg-[#0B1D3A] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div><div className="font-bold text-[16px] sm:text-lg">Prefer to talk directly?</div><div className="text-white/70 text-sm mt-1">Our team is available for a quick, clear conversation.</div></div>
        <div className="flex gap-3 w-full md:w-auto">
          <a href="https://wa.me/919820039882?text=Hello%20PolicyBond%2C%20I%20need%20insurance%20assistance." target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none bg-[#25D366] text-white rounded-full px-7 py-3 font-semibold text-center hover:bg-[#20bd5a]">WhatsApp</a>
          <a href="tel:+919820039882" className="flex-1 md:flex-none bg-white text-[#0B1D3A] rounded-full px-7 py-3 font-semibold text-center">Call +91 98200 39882</a>
        </div>
      </div>
    </div></section>
  </>;
}
