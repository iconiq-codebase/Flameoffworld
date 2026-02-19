"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function ProjectHero() {
    return (
        <section className="relative w-full h-[90vh] min-h-[700px] flex items-center overflow-hidden bg-[#050505]">

            {/* Cinematic Background with Continuous Motion */}
            <motion.div
                initial={{ scale: 1.15, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
            >
                <Image
                    src="/images/projects-page/hero-section/hero.png"
                    alt="Industrial Engineering Excellence"
                    fill
                    priority
                    className="object-cover object-center brightness-75"
                />
                {/* Layered Vignettes for Cinematic Depth */}
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </motion.div>

            {/* Side Vertical Indicator (Architectural Style) */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-12 z-20">
                <span className="text-[10px] text-white/40 uppercase tracking-[0.5em] rotate-90 origin-center whitespace-nowrap font-bold">
                    Technical Portfolio
                </span>
                <div className="w-px h-24 bg-gradient-to-b from-transparent via-red-600 to-transparent" />
                <span className="text-[10px] text-red-600 font-bold uppercase tracking-[0.3em] rotate-90">
                    2026
                </span>
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-24 w-full z-10">
                <div className="max-w-4xl">

                    {/* Tagline */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="flex items-center gap-3 mb-8"
                    >
                        <span className="w-8 h-[2px] bg-red-600" />
                        <p className="text-red-500 uppercase tracking-[0.4em] text-xs font-black">
                            Global Deployment
                        </p>
                    </motion.div>

                    {/* Masked Title Animation */}
                    <div className="overflow-hidden mb-8">
                        <motion.h1
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter"
                        >
                            Precision <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 italic font-light">
                                Engineering
                            </span>
                        </motion.h1>
                    </div>

                    {/* Description with Glassmorphism */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="backdrop-blur-sm bg-white/5 border-l border-white/10 p-6 md:p-8 mb-12 max-w-xl"
                    >
                        <p className="text-gray-300 text-lg leading-relaxed font-light">
                            Showcasing a legacy of high-stakes safety implementations. From
                            offshore energy hubs to state infrastructure, we deliver compliance
                            and security without compromise.
                        </p>
                    </motion.div>

                    {/* Project Quick Stats Header */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.3, duration: 1 }}
                        className="flex flex-wrap gap-12 items-center"
                    >
                        <div>
                            <p className="text-2xl font-bold text-white mb-1">500+</p>
                            <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Global Projects</p>
                        </div>
                        <div className="w-px h-10 bg-white/10" />
                        <div>
                            <p className="text-2xl font-bold text-white mb-1">100%</p>
                            <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Safety Compliance</p>
                        </div>
                    </motion.div>

                </div>
            </div>

            {/* Decorative "Blueprint" Grid Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
                style={{ backgroundImage: `radial-gradient(#fff 1px, transparent 1px)`, backgroundSize: '60px 60px' }} />
        </section>
    );
}