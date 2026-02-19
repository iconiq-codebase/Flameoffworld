"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const BlogHero = ({ blog }) => {
    return (
        <section className="relative h-[80vh] md:min-h-screen w-full overflow-hidden bg-[#0a0a0a]">
            {/* 1. Cinematic Background Image with Zoom Effect */}
            <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.6 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0"
            >
                <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    priority
                    className="object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                />
            </motion.div>

            {/* 2. Sophisticated Overlays */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />

            {/* 3. Content Grid */}
            <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-end pb-20">
                <div className="grid lg:grid-cols-12 gap-8 items-end">

                    {/* Left Side: Main Titles */}
                    <motion.div
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:col-span-8"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <span className="h-[1px] w-8 bg-red-600" />
                            <span className="text-red-500 font-bold text-[11px] uppercase tracking-[0.5em]">
                                {blog.category}
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter leading-[0.95] mb-8">
                            {blog.title}
                        </h1>

                        <div className="flex items-center gap-6 text-gray-400 text-[11px] uppercase tracking-[0.2em] font-medium">
                            <p>{blog.date}</p>
                            <span className="w-1 h-1 rounded-full bg-red-600" />
                            <p>8 Min Read</p>
                        </div>
                    </motion.div>

                    {/* Right Side: Floating "Glass" Detail Box */}
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="lg:col-span-4 hidden lg:block"
                    >
                        <div className="backdrop-blur-md bg-white/5 border border-white/10 p-8 rounded-sm">
                            <p className="text-gray-300 text-sm leading-relaxed italic mb-6">
                                "An in-depth analysis of modern engineering standards and their practical application in safety-critical environments."
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-red-900 border border-white/20" />
                                <div>
                                    <p className="text-white text-xs font-bold uppercase tracking-wider">Technical Review</p>
                                    <p className="text-gray-500 text-[10px] uppercase">Board Certified</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>

            {/* Decorative Technical Coordinates */}
            <div className="absolute top-1/2 right-10 -rotate-90 origin-right hidden xl:block">
                <p className="text-[10px] font-mono text-white/10 uppercase tracking-[1em]">
                    LAT: 40.7128° N / LON: 74.0060° W
                </p>
            </div>
        </section>
    );
};

export default BlogHero;