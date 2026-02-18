"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HiOutlineShieldCheck, HiOutlineCubeTransparent, HiOutlineRadio } from "react-icons/hi2";

export default function OilGasSection() {
    return (
        <section className="relative w-full py-24 bg-[#fafafa] overflow-hidden">

            {/* Background Technical Accent */}
            <div className="absolute left-0 top-0 w-full h-full opacity-[0.03] pointer-events-none hidden lg:block">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="max-w-screen-2xl mx-auto px-6 lg:px-20 grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">

                {/* Left: Multi-layered Image Composite */}
                <div className="lg:col-span-6 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 1.1 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl group "
                    >
                        <Image
                            src="/images/industries-page/oil-gas-section/oil-gas.jpg"
                            alt="Oil & Gas Infrastructure"
                            fill
                            className="object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-1000"
                        />
                        {/* Dark technical gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-60 pointer-events-none" />
                    </motion.div>

                    {/* Floating Info Tag */}
                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="absolute -bottom-8 -right-8 bg-white p-8 shadow-xl hidden md:block border-l-4 border-red-600"
                    >
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-1">Status</p>
                        <p className="text-sm font-black text-[#111] uppercase tracking-widest italic">Explosion Proof Certified</p>
                    </motion.div>
                </div>

                {/* Right Content: Technical Editorial */}
                <div className="lg:col-span-6 space-y-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <div className="flex items-center gap-4">
                            <span className="h-px w-12 bg-red-600" />
                            <p className="text-red-600 font-bold uppercase tracking-[0.4em] text-[10px]">
                                High-Stakes Environments
                            </p>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-black text-[#111111] leading-[0.9] tracking-tighter uppercase">
                            Oil & <span className="font-serif italic font-light text-gray-400 lowercase">the</span> <br />
                            Gas <span className="text-red-600">Frontier</span>
                        </h2>

                        <p className="text-gray-500 text-lg md:text-xl leading-relaxed font-light italic">
                            Where failure is not an option. We deploy advanced hazardous gas detection and
                            inertial fire suppression systems for offshore and refinery assets.
                        </p>
                    </motion.div>

                    {/* Feature Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10 border-t border-gray-100 pt-12">
                        {[
                            { icon: <HiOutlineRadio />, title: "ATEX Certified", desc: "Intrinsically safe electronics for Zone 0." },
                            { icon: <HiOutlineShieldCheck />, title: "SIL 2/3 Rated", desc: "Safety integrity level compliance." },
                            { icon: <HiOutlineCubeTransparent />, title: "Rapid Suppression", desc: "Chemical agent release in < 10ms." },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + (i * 0.1) }}
                                className="space-y-3"
                            >
                                <div className="text-red-600 text-2xl">{item.icon}</div>
                                <h4 className="font-bold text-xs uppercase tracking-widest text-[#111]">{item.title}</h4>
                                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.a
                        href="/industries/oil-gas"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="group relative inline-flex items-center gap-8 bg-[#111] text-white px-12 py-6 rounded-sm overflow-hidden"
                    >
                        <span className="relative z-10 font-bold uppercase tracking-widest text-xs">Explore Technical Details</span>
                        <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                    </motion.a>
                </div>
            </div>
        </section>
    );
}