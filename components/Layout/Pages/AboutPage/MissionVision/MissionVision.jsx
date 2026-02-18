"use client";

import { motion } from "framer-motion";
import { FaBullseye, FaEye } from "react-icons/fa";

export default function MissionVision() {
    return (
        <section className="py-24 lg:py-40 bg-[#0a0a0a] text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* Header: Left-Aligned & Modern */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <p className="text-red-600 font-bold uppercase tracking-[0.5em] text-[10px] mb-4">
                            Strategic Intent
                        </p>
                        <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-none">
                            The Core <br />
                            <span className="text-white/20">of our impact.</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="hidden md:block w-32 h-[1px] bg-white/20 mb-4"
                    />
                </div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-px bg-white/10 border border-white/10">

                    {/* Mission Section */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="group relative bg-[#0a0a0a] p-12 lg:p-20 overflow-hidden"
                    >
                        {/* Huge Ghost Number */}
                        <span className="absolute -top-10 -right-4 text-[15rem] font-black text-white/[0.02] leading-none select-none transition-all duration-700 group-hover:text-red-600/[0.05]">
                            01
                        </span>

                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-4 mb-12">
                                <div className="w-12 h-12 flex items-center justify-center border border-red-600 text-red-600 rounded-full transition-colors group-hover:bg-red-600 group-hover:text-white">
                                    <FaBullseye size={18} />
                                </div>
                                <div className="h-[1px] w-12 bg-white/20" />
                            </div>

                            <h3 className="text-3xl font-bold uppercase tracking-widest mb-8">
                                Mission
                            </h3>

                            <p className="text-white/50 leading-relaxed text-lg font-light max-w-md transition-colors group-hover:text-white/80">
                                To deliver world-class fire protection and industrial safety
                                solutions that <span className="text-white font-medium">safeguard lives and assets</span>.
                                We define safety through innovation and uncompromised compliance.
                            </p>
                        </div>

                        {/* Hover Accent Line */}
                        <div className="absolute bottom-0 left-0 w-0 h-1 bg-red-600 transition-all duration-700 group-hover:w-full" />
                    </motion.div>

                    {/* Vision Section */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="group relative bg-[#0a0a0a] p-12 lg:p-20 overflow-hidden"
                    >
                        {/* Huge Ghost Number */}
                        <span className="absolute -top-10 -right-4 text-[15rem] font-black text-white/[0.02] leading-none select-none transition-all duration-700 group-hover:text-red-600/[0.05]">
                            02
                        </span>

                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-4 mb-12">
                                <div className="w-12 h-12 flex items-center justify-center border border-red-600 text-red-600 rounded-full transition-colors group-hover:bg-red-600 group-hover:text-white">
                                    <FaEye size={18} />
                                </div>
                                <div className="h-[1px] w-12 bg-white/20" />
                            </div>

                            <h3 className="text-3xl font-bold uppercase tracking-widest mb-8">
                                Vision
                            </h3>

                            <p className="text-white/50 leading-relaxed text-lg font-light max-w-md transition-colors group-hover:text-white/80">
                                To be the global benchmark in safety engineering. We aim to
                                lead the future of <span className="text-white font-medium">integrated safety systems</span>,
                                setting the standard for reliability across critical sectors.
                            </p>
                        </div>

                        {/* Hover Accent Line */}
                        <div className="absolute bottom-0 left-0 w-0 h-1 bg-red-600 transition-all duration-700 group-hover:w-full" />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}