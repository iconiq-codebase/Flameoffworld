"use client";

import { motion } from "framer-motion";
import { HiOutlineShieldCheck } from "react-icons/hi2";

export default function TechnicalSpecs({ specs, title = "Technical Specifications" }) {
    return (
        <section className="py-32 bg-[#0a0a0a] text-white overflow-hidden">
            <div className="max-w-screen-2xl mx-auto px-6 lg:px-20">

                {/* Header with Architectural Aesthetic */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-px w-8 bg-red-600" />
                            <span className="text-red-600 font-bold uppercase tracking-[0.5em] text-[10px]">
                                Data Sheet
                            </span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
                            {title}
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="flex items-center gap-4 text-white/40 border border-white/10 px-6 py-3 rounded-full backdrop-blur-sm"
                    >
                        <HiOutlineShieldCheck className="text-red-600 text-xl" />
                        <span className="text-[10px] uppercase tracking-widest font-bold">Verified Standards ISO-9001</span>
                    </motion.div>
                </div>

                {/* The "Blueprint" Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 border-t border-white/10">
                    {specs.map((spec, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className={`group relative p-8 md:p-12 border-b border-white/10 transition-colors duration-500 hover:bg-white/[0.02] ${index % 2 === 0 ? "md:border-r" : ""
                                }`}
                        >
                            {/* Subtle Index Number */}
                            <span className="absolute top-8 right-8 text-[10px] font-mono text-white/10 group-hover:text-red-600/40 transition-colors">
                // 0{index + 1}
                            </span>

                            <div className="space-y-4">
                                <h3 className="text-white/40 uppercase tracking-[0.2em] text-[11px] font-bold group-hover:text-red-500 transition-colors">
                                    {spec.label}
                                </h3>
                                <p className="text-2xl md:text-3xl font-light tracking-tight text-white group-hover:translate-x-2 transition-transform duration-500">
                                    {spec.value}
                                </p>
                            </div>

                            {/* Bottom accent line on hover */}
                            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-red-600 group-hover:w-full transition-all duration-700" />
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Disclaimer/Note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-12 text-[10px] text-white/20 uppercase tracking-[0.3em] text-center"
                >
                    * specifications are subject to change based on regional fire safety regulations
                </motion.p>
            </div>
        </section>
    );
}