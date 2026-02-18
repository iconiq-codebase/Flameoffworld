"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function ChairmanMessage() {
    return (
        <section className="relative py-24 lg:py-40 bg-white overflow-hidden">
            {/* Background Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.03]">
                <h2 className="text-[20rem] font-black leading-none">COMMITMENT</h2>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="grid lg:grid-cols-12 gap-16 lg:gap-0 items-start">

                    {/* LEFT: THE PORTRAIT (Column 1-5) */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="lg:col-span-5 relative"
                    >
                        <div className="relative aspect-[4/5] overflow-hidden border-[12px] border-[#f8f8f8] group">
                            <Image
                                src="/images/aboutpage/chairman/chairman.jpg"
                                alt="John A. Carter"
                                fill
                                className="object-cover grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
                        </div>

                        {/* Floating Role Badge */}
                        <div className="absolute -bottom-6 -right-6 bg-red-600 text-white p-8 shadow-2xl">
                            <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-1">Founding Director</p>
                            <h4 className="text-xl font-bold tracking-tighter">John A. Carter</h4>
                        </div>
                    </motion.div>

                    {/* RIGHT: THE MESSAGE (Column 7-12) */}
                    <div className="lg:col-span-6 lg:col-start-7 pt-12">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <span className="w-8 h-[2px] bg-red-600" />
                                <p className="text-red-600 uppercase tracking-[0.6em] text-[10px] font-black">
                                    Leadership Insight
                                </p>
                            </div>

                            <h2 className="text-4xl md:text-6xl font-black text-[#111111] leading-[1] mb-12 tracking-tighter uppercase italic">
                                Safety is not a <span className="text-gray-300 not-italic">priority</span>,<br />
                                it is a <span className="text-red-600 not-italic underline decoration-1 underline-offset-8">Value.</span>
                            </h2>

                            <div className="relative">
                                {/* Visual Quote Mark */}
                                <span className="absolute -top-10 -left-8 text-8xl text-gray-100 font-serif leading-none">“</span>

                                <div className="space-y-8 text-gray-600 text-lg font-light leading-relaxed relative z-10">
                                    <p className="first-letter:text-5xl first-letter:font-black first-letter:text-black first-letter:mr-3 first-letter:float-left">
                                        Since our founding, our mission has remained unwavering—to engineer
                                        advanced safety solutions that protect lives and critical
                                        infrastructure worldwide. Every project reflects our commitment
                                        to excellence and technical rigor.
                                    </p>

                                    <p>
                                        In an evolving industrial landscape, safety is foundational.
                                        Our teams continue to push boundaries, delivering integrated
                                        fire protection and security systems built on
                                        <span className="text-black font-medium"> global standards</span> and
                                        cutting-edge technology.
                                    </p>

                                    <p className="italic font-normal text-gray-400 border-l-2 border-gray-100 pl-6 uppercase text-sm tracking-widest">
                                        "Together, we are shaping a safer tomorrow for global industry."
                                    </p>
                                </div>
                            </div>

                            {/* Sophisticated Signature Section */}
                            <div className="mt-16 pt-10 border-t border-gray-100 flex items-center justify-between">
                                <div>
                                    <p className="text-2xl font-black text-[#111111] tracking-tight uppercase">
                                        John A. Carter
                                    </p>
                                    <p className="text-gray-400 uppercase tracking-[0.3em] text-[10px] font-bold mt-1">
                                        Chairman & Chief Executive Officer
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}