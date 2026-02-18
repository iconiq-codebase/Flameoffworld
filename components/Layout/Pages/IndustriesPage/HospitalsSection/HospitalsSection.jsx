"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaMicroscope } from "react-icons/fa";
import { HiOutlinePlusSmall, HiOutlineBellAlert, HiOutlineShieldCheck } from "react-icons/hi2";

export default function HospitalsSection() {
    return (
        <section className="relative w-full py-20 bg-[#fcfcfc] overflow-hidden">

            {/* Background Medical Grid Motif */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="medical-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                            <circle cx="30" cy="30" r="1" fill="#D50000" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#medical-grid)" />
                </svg>
            </div>

            <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-20 grid lg:grid-cols-12 gap-20 items-center">

                {/* Left Side: Editorial Image & Glass Tag */}
                <div className="lg:col-span-6 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)]"
                    >
                        <Image
                            src="/images/industries-page/hospitals/hospital.jpg"
                            alt="Sterile Healthcare Environment"
                            fill
                            className="object-cover contrast-[1.05] grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
                        />
                    </motion.div>

                    {/* Floating Glass Detail Card */}
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="absolute -bottom-10 -right-10 hidden xl:block w-64 p-8 bg-white/80 backdrop-blur-xl border border-white shadow-2xl rounded-2xl"
                    >
                        <HiOutlinePlusSmall className="text-red-600 text-3xl mb-4" />
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Priority Feature</p>
                        <p className="text-sm font-black text-[#111] uppercase leading-snug">Silent Alert & Nurse Call Integration</p>
                    </motion.div>
                </div>

                {/* Right Side: High-End Content */}
                <div className="lg:col-span-6 space-y-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <div className="flex items-center gap-4">
                            <span className="text-red-600 font-bold uppercase tracking-[0.5em] text-[10px]">Critical Care</span>
                            <div className="h-[1px] flex-1 bg-gray-100" />
                        </div>

                        <h2 className="text-5xl md:text-7xl font-black text-[#111111] leading-[0.9] tracking-tighter uppercase">
                            Healthcare <br />
                            <span className="font-serif italic font-light text-gray-400 lowercase">and</span> <br />
                            Life <span className="text-red-600">Preservation</span>
                        </h2>

                        <p className="text-gray-500 text-lg md:text-xl leading-relaxed font-light border-l-2 border-red-500/20 pl-8">
                            In healthcare, every second is a life-saving opportunity. We specialize in non-disruptive, highly sensitive fire detection for operating rooms and patient wards.
                        </p>
                    </motion.div>

                    {/* Icon Feature Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {[
                            { icon: <FaMicroscope />, title: "Precision", sub: "Sensitive Labs" },
                            { icon: <HiOutlineBellAlert />, title: "Silent", sub: "Patient Comfort" },
                            { icon: <HiOutlineShieldCheck />, title: "Certified", sub: "ISO-Compliance" },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + (i * 0.1) }}
                                className="group flex flex-col items-center lg:items-start"
                            >
                                <div className="text-red-600 text-2xl mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-[#111]">{item.title}</h4>
                                <p className="text-[10px] text-gray-400 uppercase tracking-tight">{item.sub}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Premium Button */}
                    <motion.a
                        href="/industries/hospitals"
                        whileHover={{ x: 10 }}
                        className="group inline-flex items-center gap-12 bg-[#111] text-white pl-10 pr-4 py-4 rounded-full transition-all duration-500"
                    >
                        <span className="font-bold uppercase tracking-widest text-xs">Healthcare Solutions</span>
                        <div className="w-10 h-10 flex items-center justify-center bg-red-600 rounded-full group-hover:rotate-45 transition-transform duration-500">
                            <HiOutlinePlusSmall className="text-xl text-white" />
                        </div>
                    </motion.a>
                </div>
            </div>
        </section>
    );
}