"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function SitemapPage() {
    const categories = [
        {
            label: "Core Architecture",
            links: [
                { title: "Home", url: "/" },
                { title: "About Us", url: "/about" },
                { title: "Contact", url: "/contact" },
            ],
        },
        {
            label: "Engineering & Projects",
            links: [
                { title: "Projects Archive", url: "/projects" },
                { title: "Industries Served", url: "/industries" },
            ],
        },
        {
            label: "Intelligence Hub",
            links: [
                { title: "Technical Blogs", url: "/blogs" },
            ],
        },
        {
            label: "Legal & Compliance",
            links: [
                { title: "Privacy Policy", url: "/privacy-policy" },
                { title: "Terms of Service", url: "/terms-of-service" },
            ],
        },
    ];

    return (
        <section className="bg-[#fcfcfc] text-[#1a1a1a] min-h-screen pb-32 pt-40">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* --- HEADER: Technical Brief --- */}
                <div className="mb-24 relative">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-[1px] w-12 bg-red-600" />
                        <span className="text-red-600 font-bold text-[11px] uppercase tracking-[0.5em]">
                            Directory Index_01
                        </span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase mb-8">
                        Site<span className="text-gray-200">Map.</span>
                    </h1>
                    <div className="h-[1px] w-full bg-gray-200 absolute -bottom-8 left-0" />
                </div>

                {/* --- SITEMAP GRID: The Schematic Layout --- */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-y-16 gap-x-12">
                    {categories.map((cat, groupIdx) => (
                        <div key={groupIdx} className="relative">
                            {/* Category Vertical Accent */}
                            <div className="hidden lg:block absolute -left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-red-600 via-gray-100 to-transparent" />

                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-10 flex items-center justify-between">
                                {cat.label}
                                <span className="text-gray-200 font-mono">/0{groupIdx + 1}</span>
                            </h3>

                            <div className="space-y-1">
                                {cat.links.map((link, linkIdx) => (
                                    <Link
                                        key={linkIdx}
                                        href={link.url}
                                        className="group flex flex-col py-4 border-b border-gray-100 hover:border-red-600 transition-all duration-300"
                                    >
                                        <div className="flex items-baseline justify-between mb-1">
                                            <span className="text-[10px] font-mono text-gray-300 group-hover:text-red-600 transition-colors">
                                                {groupIdx + 1}.{linkIdx + 1}
                                            </span>
                                            <motion.span
                                                initial={{ opacity: 0, x: -5 }}
                                                whileHover={{ opacity: 1, x: 0 }}
                                                className="text-red-600 text-xs"
                                            >
                                                →
                                            </motion.span>
                                        </div>
                                        <h2 className="text-[15px] font-bold text-gray-800 group-hover:translate-x-2 transition-transform duration-300">
                                            {link.title}
                                        </h2>
                                        <p className="text-[10px] font-mono text-gray-400 mt-2 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                                            {link.url}
                                        </p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* --- FOOTER: Diagnostic Data --- */}
                <footer className="mt-40 pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex gap-12">
                        <div>
                            <p className="text-[9px] font-bold uppercase text-gray-400 mb-1 tracking-widest">Protocol</p>
                            <p className="text-[11px] font-mono">HTTPS/SSL_ENCRYPTED</p>
                        </div>
                        <div>
                            <p className="text-[9px] font-bold uppercase text-gray-400 mb-1 tracking-widest">Environment</p>
                            <p className="text-[11px] font-mono">PRODUCTION_v2.0.4</p>
                        </div>
                    </div>

                    <div className="text-right">
                        <p className="text-[10px] font-mono text-gray-300 uppercase tracking-widest">
                            Generated: 19 FEB 2026 // 14:02 GST
                        </p>
                    </div>
                </footer>

            </div>

            {/* Background Graphic: Blueprint Grid */}
            <div className="fixed inset-0 pointer-events-none z-[-1] opacity-[0.03]"
                style={{ backgroundImage: `radial-gradient(#000 0.5px, transparent 0.5px)`, backgroundSize: '24px 24px' }} />
        </section>
    );
}