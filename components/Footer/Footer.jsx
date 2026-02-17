"use client";

import Link from "next/link";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaChevronRight } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0A0A0A] text-white pt-24 pb-10 overflow-hidden">
      {/* Decorative Background Logo Watermark */}
      <div className="absolute -bottom-10 -right-10 text-[180px] font-black text-white/[0.02] select-none pointer-events-none tracking-tighter">
        FLAMEOFWORLD
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 mb-20">

          {/* Brand Identity */}
          <div className="space-y-8">
            <Link href="/" className="text-3xl font-black tracking-tighter text-white">
              FLAME<span className="text-[#D50000]">OF</span>WORLD
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Engineering the standards of safety. As a global leader in fire protection,
              we protect critical infrastructure in over 100 countries.
            </p>
            <div className="flex gap-4">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#D50000] hover:border-[#D50000] transition-all duration-300">
                  <Icon className="text-sm" />
                </Link>
              ))}
            </div>
          </div>

          {/* Solution Links */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-[#D50000] mb-8">Solutions</h4>
            <ul className="space-y-4">
              {["Fire Alarm Systems", "Suppression Systems", "Security & Surveillance", "Hazardous Gas Detection", "Industrial PPE"].map((item) => (
                <li key={item}>
                  <Link href="#" className="group flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-all">
                    <FaChevronRight className="text-[8px] text-[#D50000] opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Global Operations */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-white mb-8">Regional Hubs</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex flex-col">
                
                <span className="text-white font-bold">Middle East</span>
                <span>Jebel Ali Free Zone, Dubai, UAE</span>
              </li>
              <li className="flex flex-col">
                <span className="text-white font-bold">Europe</span>
                <span>Heathrow Business Park, London, UK</span>
              </li>
              <li className="flex flex-col">
                <span className="text-white font-bold">Asia Pacific</span>
                <span>Jurong Industrial Estate, Singapore</span>
              </li>
            </ul>
          </div>

          {/* Technical Newsletter */}
          <div className="space-y-6">
            <h4 className="text-[11px] font-black uppercase tracking-[0.3em] text-white mb-2">Technical Updates</h4>
            <p className="text-gray-400 text-sm">Receive the latest safety engineering whitepapers and compliance updates.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Business Email"
                className="w-full bg-white/5 border border-white/10 px-5 py-4 text-sm outline-none focus:border-[#D50000] transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-[#D50000] px-4 text-xs font-black uppercase tracking-widest hover:bg-white hover:text-[#111] transition-all"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Global Footer Bottom */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Compliance</Link>
            <Link href="#" className="hover:text-white transition-colors">Ethics & Conduct</Link>
          </div>

          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">
            &copy; {currentYear} Flame of World. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}