"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaArrowRight, FaGlobe, FaShieldAlt, FaCogs, FaAward } from "react-icons/fa";
import { useRef } from "react";

export default function CompanyOverview() {
    const containerRef = useRef(null);

    const features = [
        { title: "ISO 9001:2015", desc: "Certified Quality Systems", icon: FaShieldAlt },
        { title: "Global Presence", desc: "Operations in 25+ Nations", icon: FaGlobe },
        { title: "Rapid Response", desc: "24/7 Technical Precision", icon: FaCogs },
        { title: "Full Lifecycle", desc: "Concept to Commissioning", icon: FaAward },
    ];

    return (
        <section ref={containerRef} className="relative py-24 lg:py-40 bg-[#0a0a0a] text-white overflow-hidden">
            {/* Background Architectural Watermark */}
            <div className="absolute top-20 left-10 opacity-[0.03] select-none pointer-events-none">
                <h2 className="text-[15rem] font-black leading-none">EST.1991</h2>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* LEFT: THE VISUAL COMPOSITION */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        {/* Image Frame with Inner Glow */}
                        <div className="relative overflow-hidden rounded-sm shadow-2xl border border-white/10">
                            <Image
                                src="/images/aboutpage/company-overview/company-overview.jpg"
                                alt="Industrial Engineering"
                                width={800}
                                height={1000}
                                className="object-cover grayscale contrast-125 transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
                        </div>

                        {/* Premium Floating Badge (Glassmorphism) */}
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                            className="absolute -bottom-8 -right-8 lg:right-12 backdrop-blur-xl bg-white/5 border border-white/10 p-8 shadow-2xl hidden md:block"
                        >
                            <div className="flex flex-col">
                                <span className="text-7xl font-light tracking-tighter text-red-600">34<span className="text-2xl text-white/50">+</span></span>
                                <span className="text-[10px] uppercase tracking-[0.5em] font-medium text-white/70 mt-2">
                                    Years of Global <br /> Engineering Mastery
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* RIGHT: THE CONTENT */}
                    <div className="flex flex-col space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <span className="w-8 h-[2px] bg-red-600" />
                                <p className="text-red-500 uppercase tracking-[0.6em] text-[11px] font-bold">
                                    Legacy of Excellence
                                </p>
                            </div>

                            <h2 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1] mb-8">
                                Protecting <span className="italic font-light">Assets.</span> <br />
                                <span className="text-white/30">Empowering Industry.</span>
                            </h2>

                            <p className="text-white/60 text-lg leading-relaxed max-w-xl font-light">
                                Engineering high-fidelity safety solutions for critical infrastructure.
                                We don't just comply with standards—we define them through
                                <span className="text-white font-medium"> technical rigor</span> and
                                <span className="text-white font-medium"> architectural precision</span>.
                            </p>
                        </motion.div>

                        {/* Feature Bento Grid */}
                        <div className="grid sm:grid-cols-2 gap-8 border-t border-white/10 pt-12">
                            {features.map((item, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ x: 5 }}
                                    className="flex flex-col gap-3 group"
                                >
                                    <item.icon className="text-2xl text-red-600 mb-2 transition-transform group-hover:scale-110" />
                                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                                        {item.title}
                                    </h4>
                                    <p className="text-[11px] text-white/40 uppercase tracking-widest leading-relaxed">
                                        {item.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="pt-4"
                        >
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-12 group bg-white text-black pl-10 pr-4 py-4 rounded-full transition-all duration-500 hover:bg-red-600 hover:text-white"
                            >
                                <span className="text-[11px] font-bold uppercase tracking-[0.3em]">
                                    Request Strategic Consultation
                                </span>
                                <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center transition-transform group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-red-600">
                                    <FaArrowRight size={14} />
                                </div>
                            </Link>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}