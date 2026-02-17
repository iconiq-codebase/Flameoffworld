"use client";

import { FaIndustry, FaOilCan, FaUniversity, FaHospital, FaShip, FaBolt, FaArrowRight } from "react-icons/fa";
import Link from "next/link";

const industries = [
    {
        name: "Manufacturing",
        icon: FaIndustry,
        img: "/images/homepage/industries-served/mfg.jpg",
        description: "Precision fire suppression for high-value production lines."
    },
    {
        name: "Oil & Gas",
        icon: FaOilCan,
        img: "/images/homepage/industries-served/oil.jpg",
        description: "Explosion-proof security and hazardous gas detection."
    },
    {
        name: "Education",
        icon: FaUniversity,
        img: "/images/homepage/industries-served/edu.jpg",
        description: "Campus-wide integrated life safety and emergency alerts."
    },
    {
        name: "Healthcare",
        icon: FaHospital,
        img: "/images/homepage/industries-served/health.png",
        description: "Critical protection for oxygen-rich medical environments."
    },
    {
        name: "Maritime",
        icon: FaShip,
        img: "/images/homepage/industries-served/marine.png",
        description: "Corrosion-resistant safety systems for offshore assets."
    },
    {
        name: "Energy & Power",
        icon: FaBolt,
        img: "/images/homepage/industries-served/power.jpg",
        description: "Rapid response systems for high-voltage infrastructure."
    },
];

export default function IndustriesServed() {
    return (
        <section className="py-24 bg-white text-[#111]">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Header with "Kicker" */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <p className="text-[#D50000] font-black uppercase tracking-[0.3em] text-xs mb-3">
                            Sector Expertise
                        </p>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-none">
                            Tailored Safety For <br />
                            <span className="text-gray-300">Complex Environments.</span>
                        </h2>
                    </div>
                    <Link href="/industries" className="hidden md:flex items-center gap-3 text-xs font-black uppercase tracking-widest hover:text-[#D50000] transition-colors border-b-2 border-[#111] pb-1 hover:border-[#D50000]">
                        View All Sectors <FaArrowRight />
                    </Link>
                </div>

                {/* Industrial Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-100">
                    {industries.map((industry, index) => {
                        const Icon = industry.icon;
                        return (
                            <div
                                key={index}
                                className="group relative h-[400px] overflow-hidden border-r border-b border-gray-100 flex flex-col justify-end p-10 transition-all duration-500"
                            >
                                {/* Background Image with Zoom Effect */}
                                <div className="absolute inset-0 z-0">
                                    <div className="absolute inset-0 bg-white group-hover:bg-[#111]/80 transition-colors duration-500 z-10" />
                                    <img
                                        src={industry.img}
                                        alt={industry.name}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100 transition-transform duration-700"
                                    />
                                </div>

                                {/* Content Logic */}
                                <div className="relative z-20 transition-all duration-500 translate-y-8 group-hover:translate-y-0">
                                    <div className="w-14 h-14 bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-[#D50000] transition-colors duration-300">
                                        <Icon className="text-2xl text-[#111] group-hover:text-white transition-colors" />
                                    </div>

                                    <h3 className="text-xl font-black uppercase tracking-wider mb-3 group-hover:text-white transition-colors">
                                        {industry.name}
                                    </h3>

                                    <p className="text-gray-500 text-sm leading-relaxed opacity-0 group-hover:opacity-100 group-hover:text-gray-300 transition-all duration-500 delay-100 max-w-[240px]">
                                        {industry.description}
                                    </p>

                                    <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                                        <span className="text-[#D50000] text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                            Learn More <FaArrowRight size={10} />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}