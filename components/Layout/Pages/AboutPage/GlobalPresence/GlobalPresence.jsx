"use client";

import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaGlobeAmericas } from "react-icons/fa";
import Image from "next/image";

const regions = [
    { name: "Middle East", countries: "UAE, KSA, Qatar", pos: { top: "42%", left: "58%" } },
    { name: "Asia Pacific", countries: "SG, IN, MY", pos: { top: "55%", left: "75%" } },
    { name: "Europe", countries: "UK, DE, FR", pos: { top: "30%", left: "48%" } },
    { name: "Africa", countries: "EG, ZA, NG", pos: { top: "60%", left: "52%" } },
];

export default function GlobalPresence() {
    return (
        <section className="relative py-24 lg:py-40 bg-[#0a0a0a] text-white overflow-hidden">
            {/* Background Texture/Grid */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

                {/* Section Header */}
                <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-24 gap-12">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-6"
                        >
                            <span className="w-12 h-[1px] bg-red-600" />
                            <p className="text-red-600 uppercase tracking-[0.6em] text-[10px] font-black">
                                Operations
                            </p>
                        </motion.div>
                        <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-none">
                            Seamless <br />
                            <span className="text-white/20 italic">Global Reach.</span>
                        </h2>
                    </div>

                    <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-sm">
                        <FaGlobeAmericas className="text-red-600 text-3xl animate-pulse" />
                        <p className="text-sm text-white/60 font-light leading-snug">
                            Centralized command with <br />
                            <span className="text-white font-bold uppercase tracking-widest text-[10px]">Localized Intelligence</span>
                        </p>
                    </div>
                </div>

                {/* Interactive Map Section */}
                <div className="relative w-full aspect-[21/9] mb-32 bg-white/[0.02] rounded-2xl border border-white/5 overflow-hidden group">

                    {/* Dark Styled Map */}
                    <Image
                        src="/images/aboutpage/global/map.png" // Use a dark/monochrome map PNG
                        alt="Global Presence Map"
                        fill
                        className="object-cover opacity-40 transition-transform duration-[2s] group-hover:scale-105"
                    />

                    {/* Dynamic Hub Markers */}
                    {regions.map((region, i) => (
                        <motion.div
                            key={i}
                            className="absolute hidden md:block"
                            style={{ top: region.pos.top, left: region.pos.left }}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: i * 0.2 }}
                        >
                            <div className="relative flex items-center justify-center">
                                <motion.div
                                    className="absolute w-8 h-8 bg-red-600/30 rounded-full"
                                    animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
                                    transition={{ repeat: Infinity, duration: 2 }}
                                />
                                <FaMapMarkerAlt className="text-red-600 text-xl drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]" />

                                {/* Hover Card Tooltip */}
                                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black border border-white/10 px-3 py-1 whitespace-nowrap">
                                    <p className="text-[10px] font-bold uppercase tracking-tighter">{region.name}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Dashboard Stats */}
                <div className="grid lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
                    <div className="bg-[#0a0a0a] p-12">
                        <h3 className="text-5xl font-light tracking-tighter mb-2">25<span className="text-red-600">+</span></h3>
                        <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.4em]">Countries served</p>
                    </div>
                    <div className="bg-[#0a0a0a] p-12">
                        <h3 className="text-5xl font-light tracking-tighter mb-2">30<span className="text-red-600">+</span></h3>
                        <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.4em]">Strategic hubs</p>
                    </div>
                    <div className="bg-[#0a0a0a] p-12 lg:col-span-2 flex flex-col justify-center border-l border-white/10">
                        <div className="flex flex-wrap gap-4">
                            {regions.map((r, i) => (
                                <span key={i} className="text-[11px] font-bold border border-white/10 px-4 py-2 hover:border-red-600 transition-colors uppercase tracking-widest">
                                    {r.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Architectural Detail */}
                <div className="mt-16 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-[10px] text-white/20 font-bold uppercase tracking-[0.8em]">
                        Engineering Safety Worldwide
                    </p>
                    <div className="flex gap-12">
                        <div className="text-right">
                            <p className="text-red-600 font-bold text-xs uppercase tracking-widest mb-1">Global HQ</p>
                            <p className="text-white/60 text-[11px] font-light">Dubai International Financial Centre, UAE</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}