"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaLandmark, FaCheckCircle, FaShieldAlt } from "react-icons/fa";
import { HiOutlineBuildingOffice } from "react-icons/hi2";

export default function GovernmentProjectsSection() {
    return (
        <section className="relative py-24 bg-white overflow-hidden">
            {/* Design Accents: Grid & Glow */}
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v2h-2v-2h2zm0 8v2h-2v-2h2zm-8-8v2h-2v-2h2zm0 8v2h-2v-2h2zm-8-8v2h-2v-2h2zm0 8v2h-2v-2h2zm-8-8v2h-2v-2h2zm0 8v2h-2v-2h2z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
            />
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-red-50 rounded-full blur-[120px] -z-10 opacity-60" />

            <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
                <div className="grid lg:grid-cols-12 gap-16 items-center">

                    {/* CONTENT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="lg:col-span-6"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <span className="px-3 py-1 bg-red-50 text-red-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-red-100">
                                Institutional Grade
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.1] mb-8">
                            Securing the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">
                                Pillars of Society
                            </span>
                        </h2>

                        <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-xl">
                            Specialized fire engineering for high-security environments. From
                            ministries to transportation hubs, we provide mission-critical
                            infrastructure protection that exceeds NFPA and national mandates.
                        </p>

                        {/* Feature Grid */}
                        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5 mb-12">
                            {[
                                "Tier-1 Compliance",
                                "Public Sector Audited",
                                "Fail-Safe Systems",
                                "24/7 Priority Support",
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3 group">
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                                        <FaCheckCircle className="text-red-600 group-hover:text-white text-sm" />
                                    </div>
                                    <p className="text-slate-700 font-medium text-sm">{item}</p>
                                </div>
                            ))}
                        </div>
                        <motion.a
                            href="/industries/government"
                            whileHover={{ x: 10 }}
                            className="group inline-flex items-center gap-12 bg-[#111] text-white pl-10 pr-4 py-4 rounded-full transition-all duration-500"
                        >
                            <span className="font-bold uppercase tracking-widest text-xs">Explore Portfolio</span>
                            <div className="w-10 h-10 flex items-center justify-center bg-red-600 rounded-full group-hover:rotate-45 transition-transform duration-500">
                                <HiOutlineBuildingOffice className="text-xl text-white" />
                            </div>
                        </motion.a>
                    </motion.div>

                    {/* IMAGE SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="lg:col-span-6 relative"
                    >
                        <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/3] group">
                            {/* Decorative Frame */}
                            <div className="absolute -inset-4 border border-slate-200 rounded-[2.5rem] -z-10 translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />

                            <div className="relative h-full w-full overflow-hidden rounded-[2rem] shadow-2xl">
                                <Image
                                    src="/images/industries-page/goverment/government.jpg"
                                    alt="Government Infrastructure"
                                    fill
                                    className="object-cover transition-all duration-1000 grayscale-100 group-hover:grayscale-0 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                            </div>

                            {/* Floating Stats Badge */}
                            <div className="absolute -bottom-6 -right-6 bg-red-600 text-white p-6 rounded-2xl shadow-xl flex items-center gap-5">
                                <div className="text-center border-r border-red-500/50 pr-5">
                                    <p className="text-2xl font-bold">100%</p>
                                    <p className="text-[10px] uppercase tracking-tighter opacity-80">Compliant</p>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold tracking-tight">Standardized Protection</span>
                                    <span className="text-[10px] opacity-80">Gov. Protocol 2026-A Ready</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}