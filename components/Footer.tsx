import Link from "next/link";

export default function Footer(){
  return (
    <footer className="bg-[#0B1D3A] text-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-24 lg:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="PolicyBond" className="h-10 w-auto bg-white rounded-lg p-1" />
              <div>
                <div className="font-extrabold tracking-[0.14em] text-[15px]">POLICYBOND</div>
                <div className="text-[11px] tracking-[0.16em] opacity-70 -mt-1">Insurance Marketing Pvt. Ltd.</div>
              </div>
            </div>
            <p className="mt-4 text-[13.5px] leading-6 opacity-70 max-w-[420px]">
              Professional insurance assistance in Mumbai. We help you understand, compare and choose protection for life, health, motor and general insurance needs — with clear conversations and long-term support.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-sm">
              <span className="w-8 h-8 rounded-full bg-white/10 grid place-items-center">📞</span>
              <a href="tel:+919820039882" className="font-semibold">+91 98200 39882</a>
              <span className="opacity-40">•</span>
              <span className="opacity-70">Mumbai, Maharashtra</span>
            </div>
          </div>

          <div>
            <div className="text-[12px] tracking-[0.14em] font-semibold opacity-60 mb-4">INSURANCE</div>
            <div className="space-y-2.5 text-[13.5px] opacity-80">
              <Link href="/life-insurance" className="block hover:opacity-100">Life Insurance</Link>
              <Link href="/health-insurance" className="block hover:opacity-100">Health Insurance</Link>
              <Link href="/motor-insurance" className="block hover:opacity-100">Motor Insurance</Link>
              <Link href="/general-insurance" className="block hover:opacity-100">General Insurance</Link>
              <Link href="/advisory" className="block hover:opacity-100">Insurance Advisory</Link>
            </div>
          </div>

          <div>
            <div className="text-[12px] tracking-[0.14em] font-semibold opacity-60 mb-4">COMPANY</div>
            <div className="space-y-2.5 text-[13.5px] opacity-80">
              <Link href="/about" className="block hover:opacity-100">About Us</Link>
              <Link href="/claims-assistance" className="block hover:opacity-100">Claims Assistance</Link>
              <Link href="/resources" className="block hover:opacity-100">Resources</Link>
              <Link href="/contact" className="block hover:opacity-100">Contact</Link>
            </div>
          </div>

          <div>
            <div className="text-[12px] tracking-[0.14em] font-semibold opacity-60 mb-4">CONTACT</div>
            <div className="space-y-2 text-[13.5px] opacity-80 leading-6">
              <div>Policybond Insurance<br/>Marketing Pvt Ltd</div>
              <a href="tel:+919820039882" className="block font-semibold opacity-100">+91 98200 39882</a>
              <div>Mumbai, Maharashtra, India</div>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-white/[0.06] border border-white/10 p-5">
          <p className="text-[12px] leading-5 opacity-60">
            <span className="font-semibold opacity-90">Disclaimer:</span> Insurance products are subject to the terms, conditions, exclusions and eligibility criteria of the respective insurer. Customers should review the applicable policy wording and disclosures before making a decision. PolicyBond does not guarantee claim approval or settlement. PolicyBond is an insurance marketing entity assisting customers in exploring suitable insurance options through licensed insurers/intermediaries as applicable.
          </p>
        </div>

        <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] opacity-50 border-t border-white/10 pt-6">
          <span>© {new Date().getFullYear()} PolicyBond Insurance Marketing Pvt Ltd. All rights reserved.</span>
          <span className="flex gap-4">
            <Link href="/contact" className="hover:opacity-80">Privacy Policy</Link>
            <Link href="/contact" className="hover:opacity-80">Terms & Conditions</Link>
            <Link href="/contact" className="hover:opacity-80">Disclaimer</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
