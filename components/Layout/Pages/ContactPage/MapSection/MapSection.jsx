"use client";

import { motion } from "framer-motion";

export default function MapSection() {
    return (
        <section className="relative w-full h-[650px] bg-[#0a0a0a] overflow-hidden">

            {/* Cinematic Header Overlay */}
            <div className="absolute top-0 left-0 w-full z-20 pointer-events-none">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="inline-block backdrop-blur-md bg-white/90 p-10 shadow-2xl border-l-4 border-red-600"
                    >
                        <p className="text-red-600 uppercase tracking-[0.4em] text-[10px] font-black mb-2">
                            Global Operations
                        </p>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tighter">
                            Strategic <br /> Deployment.
                        </h2>

                        <div className="mt-6 flex items-center gap-4 text-gray-400">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Network Status</span>
                                <span className="text-xs text-green-600 font-bold uppercase">Online / Operational</span>
                            </div>
                            <div className="w-[1px] h-8 bg-gray-200" />
                            <div className="flex flex-col">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Coverage</span>
                                <span className="text-xs text-gray-900 font-bold uppercase">6 Continents</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* The Map Container with Premium Filter */}
            <div className="absolute inset-0 z-0">
                <div className="relative w-full h-full grayscale-[1] hover:grayscale-0 transition-all duration-300 invert-[0.9] contrast-[1.2] brightness-[0.9] opacity-80">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47759.198270410016!2d85.28493285276977!3d27.709030242055263!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1bf18db1ea!2sKathmandu%2044600!5e1!3m2!1sen!2snp!4v1771416753123!5m2!1sen!2snp"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>

                {/* Cinematic Vignette Overlays */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#f8f9fa] via-transparent to-[#f8f9fa]" />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#f8f9fa] via-transparent to-[#f8f9fa]" />

                {/* Subtle Scanline Effect */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
            </div>

            {/* Coordinate HUD Element */}
            <div className="absolute bottom-10 right-10 z-20 hidden md:block">
                <div className="bg-gray-900/90 backdrop-blur-sm p-4 border border-white/10">
                    <p className="text-[9px] font-mono text-white/50 mb-1 uppercase tracking-widest">Global Coordinates</p>
                    <p className="text-[11px] font-mono text-red-500">
                        LAT: 40.7128° N | LONG: 74.0060° W
                    </p>
                </div>
            </div>

            {/* Corner Accents */}
            <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-red-600/30 z-20 pointer-events-none" />
            <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-red-600/30 z-20 pointer-events-none" />

        </section>
    );
}