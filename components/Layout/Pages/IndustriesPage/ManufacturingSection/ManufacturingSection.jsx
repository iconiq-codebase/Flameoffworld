"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HiOutlineCog, HiOutlineShieldExclamation, HiOutlineCubeTransparent, HiOutlineCheckBadge } from "react-icons/hi2";

export default function ManufacturingSection() {
    return (
        <section className="relative w-full py-24 bg-[#fdfdfd] overflow-hidden">

            {/* Background Technical Motif: Engineering Grid Line */}
            <div className="absolute top-0 right-0 w-1/3 h-full border-l border-gray-100 hidden lg:block" />
            <div className="absolute top-[20%] left-0 w-full h-px bg-gray-100 hidden lg:block" />

            <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-20">
                <div className="grid lg:grid-cols-12 gap-20 items-center">

                    {/* RIGHT SIDE: Cinematic Image with Structural Overlays */}
                    <div className="lg:col-span-6 lg:order-2 relative">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className="relative aspect-[16/10] lg:aspect-[4/5] overflow-hidden rounded-sm shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)]"
                        >
                            <Image
                                src="/images/industries-page/manufacturing/manufacturing.jpg"
                                alt="High-Risk Manufacturing Zone"
                                fill
                                className="object-cover grayscale contrast-125 brightness-90 hover:grayscale-0 transition-all duration-1000"
                            />

                            {/* Glassmorphism Badge */}
                            <div className="absolute top-10 right-10 bg-white/10 backdrop-blur-md border border-white/20 p-6 hidden md:block">
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Zone_Safety_Rating</p>
                                <p className="text-2xl font-black text-red-500">EX-SIL3</p>
                            </div>
                        </motion.div>

                        {/* Decorative Offset Frame */}
                        <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-red-600 hidden lg:block" />
                    </div>

                    {/* LEFT CONTENT: Industrial Editorial */}
                    <div className="lg:col-span-6 lg:order-1 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="flex items-center gap-4">
                                <HiOutlineCog className="text-red-600 animate-spin-slow" />
                                <span className="text-red-600 font-bold uppercase tracking-[0.5em] text-[10px]">Industrial Strength</span>
                            </div>

                            <h2 className="text-5xl md:text-7xl font-black text-[#111111] leading-[0.95] tracking-tighter uppercase">
                                Heavy <br />
                                <span className="font-serif italic font-light text-gray-400 lowercase">industry</span> <br />
                                <span className="text-red-600">Precision</span>
                            </h2>

                            <p className="text-gray-500 text-lg md:text-xl leading-relaxed font-light italic border-l-2 border-red-500/20 pl-8">
                                Protecting high-output environments where downtime is a liability. Our explosion-suppression systems are engineered for the world&apos;s most volatile manufacturing zones.
                            </p>
                        </motion.div>

                        {/* Feature Cards: The "Blueprint" Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10 pt-4">
                            {[
                                { icon: <HiOutlineShieldExclamation />, title: "Explosion Suppression", sub: "Active Venting" },
                                { icon: <HiOutlineCubeTransparent />, title: "Asset Guard", sub: "Machinery Isolation" },
                                { icon: <HiOutlineCheckBadge />, title: "Compliance", sub: "NFPA / ATEX" },
                                { icon: <HiOutlineCog />, title: "Zero-Latency", sub: "Automated Shutoff" },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    className="flex items-start gap-4 group"
                                >
                                    <div className="text-red-600 text-2xl group-hover:rotate-45 transition-transform duration-500">{item.icon}</div>
                                    <div>
                                        <h4 className="text-[11px] font-black uppercase tracking-widest text-[#111]">{item.title}</h4>
                                        <p className="text-[10px] text-gray-400 uppercase tracking-tight">{item.sub}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.a
                            href="/industries/manufacturing"
                            whileHover={{ scale: 1.05 }}
                            className="inline-flex items-center justify-center bg-red-600 text-white font-bold uppercase tracking-widest text-[10px] px-12 py-5 rounded-sm hover:bg-black transition-colors duration-500"
                        >
                            Explore Solutions <span className="ml-2">→</span>
                        </motion.a>
                    </div>

                </div>
            </div>
        </section>
    );
}