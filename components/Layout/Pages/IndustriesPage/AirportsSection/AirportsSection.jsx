"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HiOutlineArrowRight } from "react-icons/hi2";

export default function AirportsSection() {
    return (
        <section className="relative w-full py-24 bg-white overflow-hidden">

            {/* Background "Radar" Motif */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square pointer-events-none opacity-[0.03]">
                <div className="absolute inset-0 border border-black rounded-full scale-[0.2]" />
                <div className="absolute inset-0 border border-black rounded-full scale-[0.4]" />
                <div className="absolute inset-0 border border-black rounded-full scale-[0.6]" />
                <div className="absolute inset-0 border border-black rounded-full scale-[0.8]" />
            </div>

            <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-20 grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
                {/* left Content: Modern Editorial */}
                <div className="lg:col-span-5 space-y-10">
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <span className="inline-block text-red-600 font-bold uppercase tracking-[0.5em] text-[10px]">
                            Critical Infrastructure
                        </span>
                        <h2 className="text-5xl md:text-6xl font-black text-[#111111] leading-[0.95] tracking-tighter uppercase">
                            Aviation & <br />
                            <span className="font-serif italic font-light text-gray-400 lowercase">the</span> <br />
                            Skyway <span className="text-red-600">Shield</span>
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed font-light italic">
                            Protecting global hubs with millisecond detection speeds. Our systems integrate seamlessly into airport operations to ensure passenger flow never stops.
                        </p>
                    </motion.div>

                    {/* Vertical Feature List - High Precision Style */}
                    <div className="space-y-6 border-l border-gray-100 pl-8">
                        {[
                            "High-Sensitivity Aspirating Smoke Detection",
                            "Multi-Phase Voice Evacuation Integration",
                            "ICAO / NFPA 415 Compliance Standards"
                        ].map((text, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + (i * 0.1) }}
                                className="flex items-center gap-4 group/item"
                            >
                                <div className="w-1.5 h-1.5 bg-red-600 rounded-full group-hover/item:scale-150 transition-transform" />
                                <span className="text-xs font-bold uppercase tracking-widest text-[#111]">{text}</span>
                            </motion.div>
                        ))}
                    </div>

                    <motion.a
                        href="/industries/airports"
                        className="group inline-flex items-center gap-6 pt-4"
                    >
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#111]">
                                View Aviation Portfolio
                            </span>
                            <div className="h-px w-full bg-black/10 mt-1 overflow-hidden">
                                <div className="h-full w-0 bg-red-600 group-hover:w-full transition-all duration-500" />
                            </div>
                        </div>
                        <div className="w-12 h-12 flex items-center justify-center border border-gray-200 rounded-full group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-500">
                            <HiOutlineArrowRight className="text-xl group-hover:text-white group-hover:translate-x-1 transition-all" />
                        </div>
                    </motion.a>
                </div>
                {/* right content: Cinematic Image with Floating Caption */}
                <div className="lg:col-span-7 relative group">
                    <motion.div
                        initial={{ clipPath: "inset(0 100% 0 0)" }}
                        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="relative aspect-[16/9] overflow-hidden rounded-sm bg-neutral-100 shadow-2xl"
                    >
                        <Image
                            src="/images/industries-page/airpots/airpot.jpg"
                            alt="Airport Integrated Safety"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                    </motion.div>

                    {/* Floating Data Tag */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="absolute -bottom-10 left-10 bg-black text-white p-6 hidden md:block"
                    >
                        <p className="text-[10px] font-mono tracking-widest text-red-500 mb-1">TRANSIT_SAFETY_PROTOCOL</p>
                        <p className="text-sm font-bold uppercase tracking-tight">Zero-Failure Detection Systems</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}