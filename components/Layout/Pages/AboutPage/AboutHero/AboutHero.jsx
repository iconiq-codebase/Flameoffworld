"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function AboutHero() {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center bg-[#fdfdfd] overflow-hidden">

            {/* Background Image - Positioned to the right for asymmetric balance */}
            <div
                className="absolute right-0 top-0 w-full lg:w-2/3 h-full bg-cover bg-center grayscale"
                style={{ backgroundImage: "url('/images/aboutpage/hero-section/about-hero.jpg')" }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-[#fdfdfd] via-[#fdfdfd]/80 to-transparent" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
                <div className="max-w-3xl">

                    {/* Breadcrumb - Clean & Architectural */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-10 flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400"
                    >
                        <Link href="/" className="hover:text-[#D50000] transition-colors">Home</Link>
                        <span className="w-8 h-[1px] bg-gray-200" />
                        <span className="text-[#111]">Company Profile</span>
                    </motion.div>

                    {/* Heading - Cinematic & High Contrast */}
                    <div className="overflow-hidden">
                        <motion.h1
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-[#111] leading-[0.9]"
                        >
                            ENGINEERING <br />
                            <span className="text-[#D50000]">INTEGRITY.</span>
                        </motion.h1>
                    </div>

                    {/* Sub-heading/Kicker */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="mt-8 text-gray-500 text-lg md:text-xl font-medium tracking-tight max-w-xl leading-relaxed"
                    >
                        For over three decades, we have defined the benchmarks of
                        <span className="text-[#111]"> industrial life safety</span> through
                        precision engineering and relentless innovation.
                    </motion.p>

                    {/* Professional CTA Row */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="mt-12 flex flex-wrap gap-6 items-center"
                    >
                        <Link
                            href="/contact"
                            className="bg-[#111] text-white px-10 py-5 text-xs font-black uppercase tracking-widest hover:bg-[#D50000] transition-all duration-500 shadow-xl shadow-black/10"
                        >
                            Inquire Now
                        </Link>

                        <Link
                            href="/projects"
                            className="group flex items-center gap-4 text-xs font-black uppercase tracking-widest text-[#111] hover:text-[#D50000] transition-colors"
                        >
                            Global Portfolio
                            <span className="w-10 h-[1px] bg-[#111] group-hover:bg-[#D50000] group-hover:w-16 transition-all duration-500" />
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Vertical Section Indicator */}
            <div className="absolute left-12 bottom-12 hidden lg:flex flex-col items-center gap-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-300 rotate-90 origin-left translate-x-1 mb-8">
                    Scroll To Explore
                </span>
                <div className="w-[1px] h-24 bg-gray-100 relative overflow-hidden">
                    <motion.div
                        initial={{ y: "-100%" }}
                        animate={{ y: "100%" }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute top-0 left-0 w-full h-1/2 bg-[#D50000]"
                    />
                </div>
            </div>
        </section>
    );
}