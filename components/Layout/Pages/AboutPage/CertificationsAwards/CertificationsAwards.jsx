"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaAward, FaShieldAlt, FaExternalLinkAlt } from "react-icons/fa";

const certifications = [
    { name: "ISO 9001", img: "/images/aboutpage/certifications/iso9001.jpg" },
    { name: "ISO 14001", img: "/images/aboutpage/certifications/iso14001.jpg" },
    { name: "OHSAS 18001", img: "/images/aboutpage/certifications/ohsas.jpg" },
    { name: "UL Certified", img: "/images/aboutpage/certifications/ul.jpg" },
    { name: "NFPA Compliant", img: "/images/aboutpage/certifications/nepa.jpg" },
    { name: "CE Mark", img: "/images/aboutpage/certifications/ce.jpg" },
];

const awards = [
    { title: "Global Safety Excellence Award", year: "2023", org: "International Safety Council" },
    { title: "Best Industrial Safety Provider", year: "2022", org: "Energy & Mining Outlook" },
    { title: "Innovation in Fire Protection", year: "2021", org: "Global Tech Summit" },
];

export default function CertificationsAwards() {
    return (
        <section className="py-24 lg:py-40 bg-white text-[#0a0a0a] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* Header: Architectural Alignment */}
                <div className="flex flex-col lg:flex-row items-baseline justify-between mb-24 gap-8">
                    <div className="max-w-xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-6"
                        >
                            <span className="w-12 h-[1px] bg-red-600" />
                            <p className="text-red-600 uppercase tracking-[0.6em] text-[10px] font-black">
                                Compliance
                            </p>
                        </motion.div>
                        <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9]">
                            Validated <br />
                            <span className="text-gray-300">Authority.</span>
                        </h2>
                    </div>
                    <p className="text-gray-400 text-sm uppercase tracking-widest font-medium max-w-[300px] leading-relaxed italic">
                        Internationally recognized for uncompromising standards in safety engineering.
                    </p>
                </div>

                {/* Certifications: The "Seal of Trust" Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-y border-gray-100 divide-x divide-gray-100 bg-white">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative py-16 px-8 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-700 hover:bg-gray-50/50"
                        >
                            <Image
                                src={cert.img}
                                alt={cert.name}
                                width={110}
                                height={70}
                                className="object-contain transition-transform duration-500 group-hover:scale-110"
                            />
                            {/* Subtle Tooltip */}
                            <span className="absolute bottom-4 text-[9px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-40 transition-opacity">
                                {cert.name}
                            </span>
                        </motion.div>
                    ))}
                </div>

                {/* Awards: The Editorial List */}
                <div className="mt-32">
                    <div className="flex items-center gap-6 mb-16">
                        <h3 className="text-xs font-black uppercase tracking-[0.4em] text-gray-400">Industry Recognition</h3>
                        <div className="flex-1 h-[1px] bg-gray-100" />
                    </div>

                    <div className="space-y-0">
                        {awards.map((award, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group grid md:grid-cols-12 items-center py-10 border-b border-gray-100 hover:bg-gray-50 transition-colors px-4"
                            >
                                <div className="md:col-span-1 text-red-600 font-black text-sm tracking-tighter">
                                    {award.year}
                                </div>

                                <div className="md:col-span-7 mt-2 md:mt-0">
                                    <h4 className="text-xl md:text-2xl font-black uppercase tracking-tight text-[#111] group-hover:text-red-600 transition-colors">
                                        {award.title}
                                    </h4>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.3em] mt-1">
                                        {award.org}
                                    </p>
                                </div>

                                <div className="md:col-span-4 flex md:justify-end mt-6 md:mt-0">
                                    <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-300 group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white transition-all duration-500">
                                        <FaAward size={16} />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Final CTA/Footnote */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-20 flex flex-col items-center justify-center text-center"
                >
                    <div className="w-px h-16 bg-gradient-to-b from-red-600 to-transparent mb-8" />
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400">
                        Committed to Global Safety Standards
                    </p>
                </motion.div>

            </div>
        </section>
    );
}