"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function BlogsGrid() {
    const blogs = [
        {
            id: 1,
            title: "Fire Safety Regulations Updated for 2026",
            slug: "fire-safety-regulations-updated-for-2026",
            category: "News",
            date: "Jan 12, 2026",
            image: "/images/blogs-page/blogs/blog-1.jpg",
            excerpt: "New international fire compliance standards introduced across multiple industries."
        },
        {
            id: 2,
            title: "Launch of Smart Detection Systems in UAE",
            slug: "launch-of-smart-detection-systems-in-uae",
            category: "Press Releases",
            date: "Dec 22, 2025",
            image: "/images/blogs-page/blogs/blog-2.jpg",
            excerpt: "Company announces advanced AI-powered fire detection systems."
        },
        {
            id: 3,
            title: "Global Fire Safety Expo 2026",
            slug: "global-fire-safety-expo-2026",
            category: "Events",
            date: "Feb 04, 2026",
            image: "/images/blogs-page/blogs/blog-3.jpg",
            excerpt: "Join us at the largest fire and safety engineering exhibition."
        },
        {
            id: 4,
            title: "Commercial Building Safety Improvements",
            slug: "commercial-building-safety-improvements",
            category: "News",
            date: "Nov 18, 2025",
            image: "/images/blogs-page/blogs/blog-1.jpg",
            excerpt: "Major safety upgrades implemented across UK commercial towers."
        }
    ];

    const categories = ["All", "News", "Press Releases", "Events"];
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredBlogs = useMemo(() => {
        return selectedCategory === "All"
            ? blogs
            : blogs.filter(blog => blog.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <section className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* Section Header */}
                <div className="flex justify-between items-end mb-20">
                    <div>
                        <span className="text-red-600 font-black text-[10px] uppercase tracking-[0.4em] block mb-4">
                            Corporate Intelligence
                        </span>
                        <h2 className="text-5xl font-black text-gray-900 tracking-tighter uppercase">
                            Latest Articles.
                        </h2>
                    </div>
                </div>

                {/* Category Filter */}
                <div className="flex items-center gap-10 mb-16 border-t pt-10 border-gray-100">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                        Category:
                    </span>

                    <div className="flex gap-10 flex-wrap">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`relative text-xs font-bold uppercase tracking-widest transition-colors ${selectedCategory === category
                                    ? "text-red-600"
                                    : "text-gray-400 hover:text-gray-900"
                                    }`}
                            >
                                {category}
                                {selectedCategory === category && (
                                    <motion.div
                                        layoutId="blogUnderline"
                                        className="absolute -bottom-2 left-0 w-full h-[2px] bg-red-600"
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Blog Grid */}
                <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredBlogs.map((blog) => (
                            <motion.div
                                key={blog.id}
                                layout
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 30 }}
                                transition={{ duration: 0.5 }}
                                className="group bg-gray-50 overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-500"
                            >
                                {/* Image */}
                                <div className="relative h-60 overflow-hidden">
                                    <Link href={`/blogs/${blog.slug}`} className="absolute inset-0 z-10" />
                                    <Image
                                        src={blog.image}
                                        alt={blog.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>

                                {/* Content */}
                                <div className="p-8">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-red-600">
                                        {blog.category}
                                    </span>

                                    <h3 className="text-xl font-bold mt-4 mb-4 leading-snug group-hover:text-red-600 transition-colors">
                                        {blog.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                        {blog.excerpt}
                                    </p>

                                    <div className="flex justify-between items-center">
                                        <span className="text-xs uppercase tracking-widest text-gray-400">
                                            {blog.date}
                                        </span>
                                        <Link href={`/blogs/${blog.slug}`} className="flex items-center gap-2">
                                            <span className="text-red-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                                Read More
                                                <div className="w-6 h-px bg-red-600" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Empty State */}
                {filteredBlogs.length === 0 && (
                    <div className="py-20 text-center border-2 border-dashed border-gray-100">
                        <p className="text-gray-400 uppercase tracking-widest text-sm font-bold">
                            No articles available in this category.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
