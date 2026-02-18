"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";

export default function CaseStudiesSection({ data }) {
    return (
        <section className="relative py-24 bg-[#0a0a0a] overflow-hidden">
            {/* Subtle Background Text */}
            <div className="absolute top-10 left-10 text-[15rem] font-black text-white/[0.02] select-none pointer-events-none">
                PROJECTS
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
                {/* Header with Industrial Layout */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="max-w-xl"
                    >
                        <p className="text-red-500 uppercase tracking-[0.5em] text-xs font-bold mb-4">
                            {data.subtitle || "Proven Results"}
                        </p>
                        <h2 className="text-4xl md:text-6xl font-light text-white leading-tight">
                            Global <span className="font-bold">Case Studies</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="hidden md:block text-right"
                    >
                        <p className="text-gray-500 text-sm max-w-xs mb-4">
                            Exploring our most complex safety implementations across the energy sector.
                        </p>
                        <div className="h-1 w-24 bg-red-600 ml-auto" />
                    </motion.div>
                </div>

                {/* Case Studies Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {data.studies.map((item, index) => (
                        <motion.a
                            key={index}
                            href={item.link}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            viewport={{ once: true }}
                            className="group relative block aspect-[4/5] overflow-hidden bg-gray-900"
                        >
                            {/* Image with Filter Effect */}
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                            {/* Content Overlay */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <div className="overflow-hidden">
                                    <motion.span
                                        className="inline-block px-3 py-1 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest mb-4 translate-y-10 group-hover:translate-y-0 transition-transform duration-500"
                                    >
                                        Success Story 0{index + 1}
                                    </motion.span>
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                                    {item.title}
                                </h3>

                                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500 opacity-0 group-hover:opacity-100">
                                    <p className="text-gray-300 text-sm mb-6 line-clamp-2">
                                        {item.description}
                                    </p>
                                </div>

                                <div className="flex items-center gap-3 text-red-500 font-bold text-xs uppercase tracking-tighter group-hover:gap-5 transition-all">
                                    <span>View Details</span>
                                    <FaArrowRight />
                                </div>
                            </div>

                            {/* Border Frame Accent */}
                            <div className="absolute inset-4 border border-white/0 group-hover:border-white/10 transition-all duration-700 pointer-events-none" />
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}