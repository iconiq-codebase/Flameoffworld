"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

export default function FireAlarmSubProducts({ products }) {
    return (
        <section className="py-32 bg-[#fafafa]">
            <div className="max-w-screen-2xl mx-auto px-6 lg:px-20">

                {/* Header - Left Aligned for a modern Editorial look */}
                <header className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <span className="text-red-600 font-bold uppercase tracking-[0.4em] text-[10px] block mb-4">
                            Technical Excellence
                        </span>
                        <h2 className="text-5xl md:text-7xl font-black text-[#111111] tracking-tighter leading-none uppercase">
                            The <span className="font-light italic font-serif">Precision</span> <br />
                            Selection
                        </h2>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gray-400 text-sm max-w-xs leading-relaxed border-l border-gray-200 pl-6"
                    >
                        Engineered for high-stakes environments where every millisecond of detection matters.
                    </motion.p>
                </header>

                {/* Products Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {products.map((product, idx) => (
                        <ProductCard key={idx} product={product} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProductCard({ product, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group cursor-pointer"
        >
            {/* Image Wrapper with reveal effect */}
            <div className="relative aspect-[4/5] mb-8 overflow-hidden bg-gray-100 rounded-sm">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />

                {/* Top Right Label */}
                <div className="absolute top-6 right-6 overflow-hidden">
                    <motion.span className="block bg-white text-[10px] font-bold py-2 px-4 tracking-widest uppercase shadow-sm translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                        Available Now
                    </motion.span>
                </div>
            </div>

            {/* Product Info */}
            <div className="space-y-3">
                <div className="flex justify-between items-start">
                    <div>
                        <span className="text-[10px] text-red-600 font-bold tracking-[0.2em] uppercase">
                            {product.category || "Safety System"}
                        </span>
                        <h3 className="text-2xl font-bold text-[#111111] mt-1 group-hover:text-red-600 transition-colors duration-300 uppercase tracking-tight">
                            {product.title}
                        </h3>
                    </div>
                    <span className="text-gray-300 font-serif italic text-2xl">0{index + 1}</span>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed max-w-[90%] font-light">
                    {product.description}
                </p>

                {product.link && (
                    <Link
                        href={product.link}
                        className="inline-flex items-center gap-4 pt-4 group/link"
                    >
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#111111]">
                            View Specifications
                        </span>
                        <div className="w-8 h-px bg-gray-300 group-hover/link:w-12 group-hover/link:bg-red-600 transition-all duration-500" />
                        <HiOutlineArrowNarrowRight className="text-red-600 opacity-0 -translate-x-4 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-500" />
                    </Link>
                )}
            </div>
        </motion.div>
    );
}