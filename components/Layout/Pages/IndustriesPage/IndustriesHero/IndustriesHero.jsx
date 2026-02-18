"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function IndustriesHero() {
    const containerRef = useRef(null);

    // Parallax effect for the background image
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section
            ref={containerRef}
            className="relative w-full h-[90vh] min-h-[700px] flex items-center bg-[#fafafa] overflow-hidden"
        >
            {/* Background Layer with Parallax */}
            <motion.div style={{ y }} className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center grayscale contrast-125"
                    style={{ backgroundImage: "url('/images/industries-page/hero-section/hero.jpg')" }}
                />
                {/* Advanced Overlay: Glassmorphism blend */}
                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#fafafa] via-transparent to-transparent" />
            </motion.div>

            <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 lg:px-20">
                <div className="max-w-4xl">
                    {/* Animated Accent Line */}
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "80px" }}
                        transition={{ duration: 1, ease: "circOut" }}
                        className="h-1 bg-red-600 mb-8"
                    />

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="text-red-600 font-bold uppercase tracking-[0.5em] text-[10px] block mb-4">
                            Sector Specialization
                        </span>

                        <h1 className="text-6xl md:text-8xl font-black text-[#111111] leading-[0.95] tracking-tighter uppercase mb-8">
                            Protecting <br />
                            <span className="font-light italic font-serif lowercase text-gray-400">the</span> Global <br />
                            <span className="text-red-600">Infrastructure</span>
                        </h1>

                        <p className="text-gray-500 text-lg md:text-xl max-w-xl leading-relaxed font-light border-l border-gray-200 pl-8">
                            Precision-engineered fire protection across high-stakes environments.
                            From heavy manufacturing to critical healthcare facilities, we secure
                            the pulse of modern industry.
                        </p>
                    </motion.div>

                    {/* Floating Stats or Mini-Nav */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="mt-16 flex flex-wrap gap-12 border-t border-gray-100 pt-10"
                    >
                        {[
                            { label: "Sectors", value: "12+" },
                            { label: "Global Projects", value: "2.5k" },
                            { label: "Certifications", value: "UL/FM" }
                        ].map((stat, i) => (
                            <div key={i} className="space-y-1">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                                <p className="text-2xl font-black text-[#111111]">{stat.value}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Modern Side Indicator */}
            <div className="absolute right-12 bottom-12 hidden lg:flex items-center gap-6 rotate-90 origin-right">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-300">
                    Scroll to Explore Sectors
                </span>
                <div className="w-12 h-px bg-gray-200" />
            </div>
        </section>
    );
}