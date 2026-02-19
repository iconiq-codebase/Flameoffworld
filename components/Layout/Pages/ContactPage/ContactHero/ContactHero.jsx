"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function ContactHero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);

    return (
        <section ref={containerRef} className="relative w-full h-[85vh] min-h-[750px] flex items-center bg-[#f8f9fa] overflow-hidden">

            {/* Background Engineering Grid */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
                        backgroundSize: '40px 40px'
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-l from-white/80 via-transparent to-transparent" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {/* Minimalist Badge */}
                        <div className="flex items-center gap-4 mb-8">
                            <span className="w-10 h-[1px] bg-red-600" />
                            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-red-600">
                                Contact Global Operations
                            </span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black text-gray-900 leading-[0.9] mb-8 tracking-tighter">
                            Ready to <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-500">Respond.</span>
                        </h1>

                        <p className="text-gray-500 text-lg md:text-xl max-w-md leading-relaxed mb-12 border-l-2 border-red-600/20 pl-6">
                            Connect with our elite technical consultants to deploy world-class safety systems in high-risk environments.
                        </p>

                        <motion.div className="flex flex-col sm:flex-row gap-6">
                            <button className="group relative px-10 py-5 bg-gray-900 text-white overflow-hidden">
                                <div className="absolute inset-0 w-0 bg-red-600 transition-all duration-500 group-hover:w-full" />
                                <span className="relative z-10 text-xs font-bold uppercase tracking-widest">Start Consultation</span>
                            </button>
                            <button className="px-10 py-5 border border-gray-200 text-gray-900 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors">
                                View Network
                            </button>
                        </motion.div>
                    </motion.div>

                    {/* Premium Image Composition */}
                    <div className="relative hidden lg:block h-[600px]">
                        {/* Primary Image - Large Industrial Scale */}
                        <motion.div
                            style={{ y: y1 }}
                            className="absolute right-0 top-0 w-[80%] h-[450px] rounded-sm overflow-hidden shadow-2xl z-10"
                        >
                            <Image
                                src="/images/contact-page/hero-section/industrial-hero-large.png" // Replace with a high-end shot of a refinery or rig
                                alt="Industrial Facility"
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gray-900/10" />
                        </motion.div>

                        {/* Secondary Image - Detail/Human Element */}
                        <motion.div
                            style={{ y: y2 }}
                            className="absolute left-0 bottom-0 w-[50%] h-[300px] rounded-sm overflow-hidden shadow-2xl z-20 border-[12px] border-white"
                        >
                            <Image
                                src="/images/contact-page/hero-section/technical-detail.png" // Replace with a detail shot of safety tech or an engineer
                                alt="Technical Detail"
                                fill
                                className="object-cover"
                            />
                        </motion.div>

                        {/* Floating Stats Card (Glassmorphism) */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 }}
                            className="absolute -right-8 bottom-20 z-30 backdrop-blur-md bg-white/80 p-8 shadow-xl border border-white/20"
                        >
                            <p className="text-red-600 font-black text-3xl mb-1">24/7</p>
                            <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">Emergency Response <br /> Support Worldwide</p>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}