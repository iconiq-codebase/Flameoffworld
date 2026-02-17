"use client";

import Image from "next/image";

const certifications = [
    { name: "ISO 9001", img: "/images/homepage/certifications/iso9001.jpg", detail: "Quality Management" },
    { name: "ISO 14001", img: "/images/homepage/certifications/iso14001.jpg", detail: "Environmental Standard" },
    { name: "OHSAS 18001", img: "/images/homepage/certifications/ohsas.jpg", detail: "Health & Safety" },
    { name: "UL Certified", img: "/images/homepage/certifications/ul.jpg", detail: "Global Safety Listing" },
    { name: "NFPA Member", img: "/images/homepage/certifications/nepa.jpg", detail: "Fire Protection Standards" },
    { name: "CE Mark", img: "/images/homepage/certifications/ce.jpg", detail: "European Compliance" },
];

export default function Certifications() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Section Header */}
                <div className="text-center mb-16 space-y-4">
                    <p className="text-[#D50000] font-black uppercase tracking-[0.4em] text-xs">
                        Certified Excellence
                    </p>
                    <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#111]">
                        Compliant with Global <br />
                        <span className="text-gray-300">Safety Standards</span>
                    </h2>
                    <div className="w-16 h-1 bg-[#D50000] mx-auto mt-6" />
                </div>

                {/* Certification Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-gray-100 border border-gray-100 shadow-2xl">
                    {certifications.map((cert, index) => (
                        <div
                            key={index}
                            className="group relative bg-white flex flex-col items-center justify-center p-8 md:p-12 transition-all duration-500 overflow-hidden"
                        >
                            {/* Hover Reveal Background */}
                            <div className="absolute inset-0 bg-gray-50 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />

                            {/* Image Container */}
                            <div className="relative w-20 h-20 md:w-24 md:h-24 mb-6 z-10 transition-transform duration-500 group-hover:scale-110">
                                <Image
                                    src={cert.img}
                                    alt={cert.name}
                                    fill
                                    className="object-contain grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
                                />
                            </div>

                            {/* Text Content */}
                            <div className="relative z-10 text-center">
                                <p className="font-black text-[10px] uppercase tracking-widest text-[#111] mb-1">
                                    {cert.name}
                                </p>
                                <p className="text-[9px] text-gray-400 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {cert.detail}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Trust Kicker */}
                <div className="mt-16 text-center">
                    <p className="text-gray-500 text-sm max-w-2xl mx-auto leading-relaxed">
                        Our systems are rigorously tested and certified by the world's leading authorities, ensuring that your industrial assets meet every local and international safety requirement.
                    </p>
                </div>
            </div>
        </section>
    );
}