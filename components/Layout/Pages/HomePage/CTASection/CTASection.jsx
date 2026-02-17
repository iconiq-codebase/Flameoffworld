"use client";

import Link from "next/link";
import { FaArrowRight, FaHeadset, FaFileAlt } from "react-icons/fa";

export default function CTASection() {
    return (
        <section className="relative py-24 bg-[#111] overflow-hidden">
            {/* Subtle Industrial Texture Background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute inset-0 bg-[url('/images/tech-grid.png')] bg-repeat opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#111] via-transparent to-[#111]" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center">

                {/* Decorative Element */}
                <div className="inline-block w-12 h-1 bg-[#D50000] mb-8" />

                <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-tight mb-8">
                    Secure Your <span className="text-gray-500">Infrastructure</span> <br />
                    With World-Class Engineering.
                </h2>

                <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed">
                    From global manufacturing hubs to critical offshore assets, we provide
                    the engineering precision and 24/7 support required to protect what matters most.
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                    {/* Primary Path */}
                    <Link
                        href="/contact"
                        className="group relative w-full sm:w-auto bg-[#D50000] text-white font-black uppercase tracking-[0.2em] text-xs px-10 py-5 overflow-hidden transition-all duration-300"
                    >
                        <span className="relative z-10 flex items-center justify-center gap-3">
                            Start Your Project <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </Link>
                </div>

                {/* Trust Footer */}
                <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-8 md:gap-16">
                    <div className="flex items-center gap-3">
                        <FaHeadset className="text-[#D50000]" />
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">24/7 Technical Support</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Global Response Units Active</span>
                    </div>
                </div>
            </div>
        </section>
    );
}