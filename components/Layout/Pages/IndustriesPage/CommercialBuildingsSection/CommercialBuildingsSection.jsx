"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HiOutlineBuildingOffice2, HiOutlineSparkles, HiOutlineSignal, HiOutlineShieldCheck } from "react-icons/hi2";

export default function CommercialBuildingsSection() {
    return (
        <section className="relative w-full py-20 bg-white overflow-hidden">

            {/* Background Architectural Grid (Subtle) */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="arch-grid" width="100" height="100" patternUnits="userSpaceOnUse">
                            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="black" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#arch-grid)" />
                </svg>
            </div>

            <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-20">
                <div className="grid lg:grid-cols-12 gap-20 items-center">

                    {/* LEFT SIDE: Cinematic Image with Architectural Overlays */}
                    <div className="lg:col-span-6 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 1.1 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] group"
                        >
                            <Image
                                src="/images/industries-page/commercial-buildings/commercial-buildings.jpg"
                                alt="Modern Skyscraper Interior"
                                fill
                                className="object-cover contrast-[1.05] grayscale group-hover:grayscale-0 transition-all duration-1000"
                            />
                            {/* Subtle Linear Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40" />
                        </motion.div>

                        {/* Architectural Label Overlay */}
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                            className="absolute -bottom-8 -left-8 bg-white p-8 shadow-2xl hidden md:block border-l-4 border-red-600"
                        >
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-1">Sector_Code</p>
                            <p className="text-sm font-black text-[#111] uppercase tracking-widest italic font-serif">Luxury & High-Rise</p>
                        </motion.div>
                    </div>

                    {/* RIGHT CONTENT: Architectural Editorial */}
                    <div className="lg:col-span-6 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="flex items-center gap-4">
                                <span className="text-red-600 font-bold uppercase tracking-[0.5em] text-[10px]">Urban Infrastructure</span>
                                <div className="h-[1px] flex-1 bg-gray-100" />
                            </div>

                            <h2 className="text-5xl md:text-7xl font-black text-[#111111] leading-[0.9] tracking-tighter uppercase">
                                Modern <br />
                                <span className="font-serif italic font-light text-gray-400 lowercase">commercial</span> <br />
                                <span className="text-red-600">Ecosystems</span>
                            </h2>

                            <p className="text-gray-500 text-lg md:text-xl leading-relaxed font-light border-l-2 border-red-500/20 pl-8">
                                Intelligent safety for the vertical world. We provide addressable fire networks and automated suppression for high-density commercial towers and luxury hospitality hubs.
                            </p>
                        </motion.div>

                        {/* Feature Cards: The "System Architecture" Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10 pt-4">
                            {[
                                { icon: <HiOutlineSignal />, title: "Addressable Networks", sub: "Point-ID Accuracy" },
                                { icon: <HiOutlineSparkles />, title: "Aesthetic Integration", sub: "Low-Profile Sensors" },
                                { icon: <HiOutlineBuildingOffice2 />, title: "BMS Integration", sub: "Smart-Tower Ready" },
                                { icon: <HiOutlineShieldCheck />, title: "Global Compliance", sub: "UL / NFPA Standards" },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    className="flex items-start gap-4 group"
                                >
                                    <div className="text-red-600 text-2xl group-hover:scale-110 transition-transform duration-500">{item.icon}</div>
                                    <div>
                                        <h4 className="text-[11px] font-black uppercase tracking-widest text-[#111]">{item.title}</h4>
                                        <p className="text-[10px] text-gray-400 uppercase tracking-tight">{item.sub}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                         <motion.a
                            href="/industries/commercial"
                            whileHover={{ x: 10 }}
                            className="group inline-flex items-center gap-12 bg-[#111] text-white pl-10 pr-4 py-4 rounded-full transition-all duration-500"
                        >
                            <span className="font-bold uppercase tracking-widest text-xs">Explore Portfolio</span>
                            <div className="w-10 h-10 flex items-center justify-center bg-red-600 rounded-full group-hover:rotate-45 transition-transform duration-500">
                                <HiOutlineBuildingOffice2 className="text-xl text-white" />
                            </div>
                        </motion.a>
                    </div>

                </div>
            </div>
        </section>
    );
}