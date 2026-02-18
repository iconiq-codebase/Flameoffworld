"use client";

import { motion } from "framer-motion";
import { FaExclamationTriangle } from "react-icons/fa";

export default function ChallengesSection({ data }) {
    return (
        <section className="relative py-24 bg-[#0a0a0a] overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-red-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-900/5 rounded-full blur-[100px]" />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-8 h-[1px] bg-red-600" />
                            <p className="text-red-500 uppercase tracking-[0.4em] text-xs font-bold">
                                {data.subtitle || "The Stakes"}
                            </p>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-light text-white leading-tight">
                            {data.title.split(' ').map((word, i) =>
                                word.toLowerCase() === "challenges" ? <span key={i} className="font-bold text-red-600"> {word}</span> : <span key={i}> {word}</span>
                            )}
                        </h2>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gray-400 text-sm uppercase tracking-widest hidden md:block pb-2"
                    >
                        Critical Risk Assessment / 01
                    </motion.p>
                </div>

                {/* Challenges Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1px bg-white/10 border border-white/10">
                    {data.challenges.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group relative bg-[#0f0f0f] p-10 hover:bg-[#141414] transition-all duration-500 overflow-hidden"
                        >
                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-600/10 via-transparent to-transparent" />

                            {/* Numbering */}
                            <span className="absolute top-6 right-8 text-white/5 font-bold text-6xl group-hover:text-red-600/10 transition-colors duration-500">
                                0{index + 1}
                            </span>

                            <div className="relative z-10">
                                <div className="w-12 h-12 rounded-full border border-red-600/30 flex items-center justify-center mb-8 group-hover:border-red-600 group-hover:bg-red-600 transition-all duration-500">
                                    <FaExclamationTriangle className="text-red-600 group-hover:text-white text-lg transition-colors" />
                                </div>

                                <h3 className="text-xl font-bold text-white mb-4 tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                                    {item.title}
                                </h3>

                                <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                                    {item.description}
                                </p>
                            </div>

                            {/* Bottom Border Accent */}
                            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-600 group-hover:w-full transition-all duration-700" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}