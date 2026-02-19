"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function IndustryNotFound() {
    return (
        <section className="relative h-screen flex items-center justify-center bg-[#050505] overflow-hidden">

            {/* Background Graphic: Grid and Technical Accents */}
            <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

            <div className="relative z-10 text-center px-6">

                {/* Animated Icon Element */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 flex justify-center"
                >
                    <div className="w-20 h-20 border border-red-600/30 rounded-full flex items-center justify-center relative">
                        <div className="absolute inset-0 border border-red-600 rounded-full animate-ping opacity-20" />
                        <span className="text-red-600 text-3xl font-light">!</span>
                    </div>
                </motion.div>

                {/* Technical Error Code */}
                <motion.span
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-red-600 font-mono text-[10px] uppercase tracking-[0.5em] block mb-4"
                >
                    Error_Code: 404_NULL_POINTER
                </motion.span>

                {/* Heading */}
                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-white text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6"
                >
                    Industry <span className="text-gray-600">Unidentified.</span>
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-400 text-sm md:text-base leading-relaxed max-w-md mx-auto mb-10"
                >
                    The sector you are attempting to access is either outside our current
                    operational parameters or has been reclassified in the 2026 registry.
                </motion.p>

                {/* Action Button */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <Link
                        href="/industries"
                        className="inline-flex items-center gap-4 group"
                    >
                        <span className="h-[1px] w-8 bg-red-600 group-hover:w-12 transition-all" />
                        <span className="text-white text-[11px] font-black uppercase tracking-[0.3em]">
                            Return to Registry
                        </span>
                    </Link>
                </motion.div>
            </div>

            {/* Decorative Corner Text */}
            <div className="absolute bottom-10 right-10 text-[9px] font-mono text-white/10 uppercase tracking-widest text-right">
                Status: Request_Terminated <br />
                System: Core_V4.2
            </div>
        </section>
    );
}