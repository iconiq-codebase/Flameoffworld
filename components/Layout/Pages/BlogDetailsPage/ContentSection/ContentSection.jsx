"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

const ContentSection = ({ content }) => {
    const blogs = [
        { id: 1, title: "Fire Safety Regulations Updated for 2026", slug: "fire-safety-regulations-updated-for-2026", category: "News", date: "Jan 12, 2026", image: "/images/blogs-page/blogs/blog-1.jpg" },
        { id: 2, title: "Launch of Smart Detection Systems in UAE", slug: "launch-of-smart-detection-systems-in-uae", category: "Press Releases", date: "Dec 22, 2025", image: "/images/blogs-page/blogs/blog-2.jpg" },
        { id: 3, title: "Global Fire Safety Expo 2026", slug: "global-fire-safety-expo-2026", category: "Events", date: "Feb 04, 2026", image: "/images/blogs-page/blogs/blog-3.jpg" },
        { id: 4, title: "Commercial Building Safety Improvements", slug: "commercial-building-safety-improvements", category: "News", date: "Nov 18, 2025", image: "/images/blogs-page/blogs/blog-1.jpg" }
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 grid lg:grid-cols-12 gap-16 lg:gap-24 bg-white">

            {/* --- MAIN ARTICLE (8 Cols) --- */}
            <article className="lg:col-span-8 group/article">

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="prose prose-lg max-w-none prose-headings:font-bold prose-p:text-gray-600 prose-p:leading-relaxed"
                >
                    {/* Main Intro */}
                    <p className="text-2xl font-light leading-snug text-gray-900 mb-12 border-l-4 border-red-600 pl-8">
                        {content || "The evolution of fire safety architecture requires a paradigm shift from passive protection to active intelligence."}
                    </p>

                    <h2 className="text-4xl font-bold tracking-tight text-[#0a0a0a] mb-6">
                        Key Industry Impact
                    </h2>

                    <p className="mb-10">
                        The updated compliance framework mandates upgraded alarm panels, integrated evacuation systems, and stricter inspection intervals. Organizations must align operations with the new standards before Q4 2026.
                    </p>

                    {/* 1. Refined Quote Block */}
                    <figure className="my-16 relative p-12 bg-[#f9f9f9] overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-red-600" />
                        <span className="absolute -top-4 -left-2 text-[12rem] font-serif text-black/5 leading-none select-none">“</span>
                        <blockquote className="relative z-10 border-none p-0">
                            <p className="text-2xl font-medium text-gray-900 italic leading-relaxed">
                                “Fire protection is no longer reactive — it must be predictive, intelligent, and fully integrated.”
                            </p>
                            <footer className="mt-6 flex items-center gap-4">
                                <div className="h-[1px] w-8 bg-gray-300" />
                                <cite className="not-italic text-xs font-bold uppercase tracking-[0.3em] text-red-600">
                                    Chief Safety Officer
                                </cite>
                            </footer>
                        </blockquote>
                    </figure>

                    {/* 2. Precision Image Frame */}
                    <div className="relative group/img overflow-hidden rounded-sm mb-12">
                        <div className="absolute inset-0 border-[1px] border-white/20 z-10 pointer-events-none m-4" />
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.6 }}
                            className="relative h-[500px]"
                        >
                            <Image
                                src="/images/blogs-page/blogs/blog-1.jpg"
                                alt="Industrial system"
                                fill
                                className="object-cover transition-filter duration-700 grayscale-[30%] group-hover/img:grayscale-0"
                            />
                        </motion.div>
                        <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-md px-4 py-2 text-[10px] text-white font-mono uppercase tracking-widest z-20">
                            Fig 1.1 // Thermal Detection Core
                        </div>
                    </div>

                    <p className="text-gray-600">
                        Engineering teams are advised to conduct comprehensive system audits and initiate phased upgrades to minimize operational disruption.
                    </p>
                </motion.div>
            </article>

            {/* --- SIDEBAR (4 Cols) --- */}
            <aside className="lg:col-span-4 space-y-16">
                <div className="sticky top-12">

                    {/* 3. Modern Category List */}
                    <section className="mb-16">
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.4em] text-gray-400 mb-8 flex items-center gap-4">
                            Categories <span className="h-[1px] flex-grow bg-gray-100" />
                        </h3>
                        <ul className="space-y-1">
                            {["News", "Press Releases", "Events"].map((cat) => (
                                <li key={cat}>
                                    <Link href="#" className="flex justify-between items-center py-3 group hover:px-2 transition-all duration-300 rounded-sm hover:bg-red-50">
                                        <span className="text-sm font-semibold group-hover:text-red-600 transition-colors">{cat}</span>
                                        <span className="text-[10px] font-mono text-gray-400 bg-gray-50 px-2 py-1 rounded-full group-hover:bg-red-100 group-hover:text-red-700">12</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* 4. Editorial Recent Posts */}
                    <section>
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.4em] text-gray-400 mb-8 flex items-center gap-4">
                            Latest Insights <span className="h-[1px] flex-grow bg-gray-100" />
                        </h3>
                        <div className="space-y-10">
                            {blogs.map((item) => (
                                <div key={item.id} className="group cursor-pointer">
                                    <div className="flex gap-6 items-start">
                                        <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-sm">
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                fill
                                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                        </div>
                                        <div>
                                            <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest block mb-2">
                                                {item.category}
                                            </span>
                                            <Link href={`/blogs/${item.slug}`}>
                                                <h4 className="text-[15px] font-bold leading-tight group-hover:text-red-600 transition-colors decoration-red-600 decoration-2 underline-offset-4 group-hover:underline">
                                                    {item.title}
                                                </h4>
                                            </Link>
                                            <p className="text-[10px] font-mono text-gray-400 mt-2">{item.date}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 5. Newsletter Callout */}
                    <div className="mt-16 p-8 bg-black text-white rounded-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-2 text-[8px] font-mono opacity-20">SYSTEM_AUTH_01</div>
                        <p className="text-xs font-bold uppercase tracking-widest mb-4">Newsletter</p>
                        <p className="text-sm text-gray-400 mb-6">Get technical updates delivered to your inbox.</p>
                        <input type="email" placeholder="Email Address" className="w-full bg-white/10 border border-white/20 p-3 text-xs focus:outline-none focus:border-red-600 mb-4" />
                        <button className="w-full bg-red-600 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition-colors">Subscribe</button>
                    </div>

                </div>
            </aside>
        </div>
    );
};

export default ContentSection;