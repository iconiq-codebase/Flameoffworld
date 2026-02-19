"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaChevronDown, FaBars, FaTimes, FaPhoneAlt, FaEnvelope, FaSearch, FaArrowRight } from "react-icons/fa";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [megaOpen, setMegaOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        // Prevent scrolling when mobile menu is open
        if (isOpen) document.body.style.overflow = 'hidden';
        else document.body.style.overflow = 'unset';
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isOpen]);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Industries", href: "/industries" },
        { name: "Projects", href: "/projects" },
        { name: "News/Media", href: "/blogs" },
    ];

    return (
        <>
            {/* Desktop Backdrop Overlay */}
            <div
                className={`fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 transition-opacity duration-500 hidden lg:block ${megaOpen || searchOpen ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                onMouseEnter={() => { setMegaOpen(false); setSearchOpen(false); }}
            />

            <header className={`fixed w-full top-0 z-50 transition-all duration-500 ${scrolled ? "bg-white shadow-xl" : "bg-white"
                }`}>

                {/* Top Bar */}
                <div className="hidden md:flex justify-between items-center px-12 py-1.5 bg-[#111] text-[10px] uppercase tracking-[0.2em] text-gray-400">
                    <div className="flex gap-8">
                        <span className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                            <FaEnvelope className="text-[#D50000]" /> info@flameofworld.com
                        </span>
                        <span className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                            <FaPhoneAlt className="text-[#D50000]" /> +977-01-XXXXXX
                        </span>
                    </div>
                    <div className="flex gap-4 font-bold">
                        <Link href="/careers" className="hover:text-white transition-colors">Careers</Link>
                        <span className="text-gray-700">|</span>
                        <Link href="/contact" className="hover:text-white transition-colors">Support</Link>
                    </div>
                </div>

                {/* Main Navbar */}
                <div className="max-w-7xl mx-auto flex justify-between items-center px-6 lg:px-12 py-5">

                    <Link href="/" className="text-2xl font-black tracking-tighter text-[#111]">
                        FLAME<span className="text-[#D50000]">OF</span>WORLD
                    </Link>

                    {/* Desktop Menu */}
                    <nav className="hidden lg:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="relative group text-[12px] font-bold uppercase tracking-widest text-[#111]"
                            >
                                {link.name}
                                <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-[#D50000] transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        ))}

                        <div className="relative py-2 cursor-pointer" onMouseEnter={() => { setMegaOpen(true); setSearchOpen(false); }}>
                            <button className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-[#111]">
                                Solutions
                                <FaChevronDown className={`transition-transform duration-300 ${megaOpen ? 'rotate-180 text-[#D50000]' : ''}`} size={10} />
                            </button>
                        </div>
                    </nav>

                    {/* Desktop Search & CTA */}
                    <div className="hidden lg:flex items-center gap-8">
                        <button onClick={() => { setSearchOpen(!searchOpen); setMegaOpen(false); }} className="text-[#111] hover:text-[#D50000] transition-colors">
                            {searchOpen ? <FaTimes size={18} /> : <FaSearch size={18} />}
                        </button>
                        <Link href="/contact" className="bg-[#D50000] text-white px-8 py-3 text-[11px] font-black uppercase tracking-widest hover:bg-[#111] transition-all duration-300 shadow-lg">
                            Get a Quote
                        </Link>
                    </div>

                    {/* Mobile Toggle & Search Icon */}
                    <div className="lg:hidden flex items-center gap-5">
                        <button className="lg:hidden text-[#111]" onClick={() => setIsOpen(true)}>
                            <FaBars size={22} />
                        </button>
                    </div>
                </div>

                {/* DESKTOP SEARCH PANEL */}
                <div className={`absolute left-0 w-full bg-white border-t border-gray-100 hidden lg:block overflow-hidden transition-all duration-500 ease-in-out z-30 ${searchOpen ? "max-h-[120px] opacity-100 shadow-xl" : "max-h-0 opacity-0"
                    }`}>
                    <div className="max-w-4xl mx-auto px-6 py-8 flex items-center">
                        <input type="text" placeholder="Search products, projects..." className="w-full text-2xl font-light text-gray-800 outline-none" />
                        <button className="p-4 bg-[#111] text-white hover:bg-[#D50000] transition-colors"><FaSearch size={20} /></button>
                    </div>
                </div>

                {/* DESKTOP MEGA MENU */}
                <div
                    className={`absolute left-0 w-full bg-white border-t border-gray-100 shadow-2xl transition-all duration-500 ease-in-out z-20 hidden lg:block ${megaOpen ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0 pointer-events-none"
                        }`}
                    onMouseLeave={() => setMegaOpen(false)}
                >
                    <div className="max-w-7xl mx-auto px-12 py-12 grid grid-cols-4 gap-12">
                        <MegaColumn title="Fire Safety" items={["Alarms", "Fighting Systems", "Sprinklers", "Suppression"]} />
                        <MegaColumn title="Security" items={["CCTV", "Access Control", "Biometrics", "Intrusion"]} />
                        <MegaColumn title="Protection" items={["Emergency Lights", "Gas Detection", "PPE", "Fire Doors"]} />
                        <div className="bg-gray-50 p-6 rounded-lg">
                            <p className="text-[#D50000] font-black text-xs uppercase mb-2 italic">Consultation</p>
                            <p className="text-gray-500 text-sm mb-4 leading-relaxed">Need a customized safety design?</p>
                            <Link href="/contact" className="text-[#111] text-xs font-bold border-b-2 border-[#D50000] pb-1">Book Now</Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* MOBILE SIDEBAR OVERLAY */}
            <div className={`fixed inset-0 bg-[#111]/90 backdrop-blur-md z-[60] lg:hidden transition-all duration-500 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
                <div className={`absolute right-0 top-0 h-full w-[85%] max-w-[400px] bg-white transition-transform duration-500 ease-out shadow-[-20px_0_40px_rgba(0,0,0,0.3)] ${isOpen ? "translate-x-0" : "translate-x-full"}`}>

                    {/* Header in Sidebar */}
                    <div className="flex justify-between items-center px-8 py-6 border-b">
                        <span className="font-black text-xl tracking-tighter">MENU</span>
                        <button onClick={() => setIsOpen(false)} className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full"><FaTimes /></button>
                    </div>

                    <div className="p-8 space-y-8 overflow-y-auto h-[calc(100vh-100px)]">
                        {/* Mobile Search Input */}
                        <div className="relative">
                            <input type="text" placeholder="Search..." className="w-full bg-gray-100 px-5 py-3 rounded-full text-sm outline-none focus:ring-1 ring-[#D50000]" />
                            <FaSearch className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                        </div>

                        {/* Navigation Links */}
                        <nav className="flex flex-col gap-6">
                            {navLinks.map(link => (
                                <Link key={link.name} href={link.href} className="text-lg font-bold text-[#111] border-b border-gray-50 pb-2" onClick={() => setIsOpen(false)}>
                                    {link.name}
                                </Link>
                            ))}

                            {/* Mobile Accordion */}
                            <div>
                                <button
                                    onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                                    className="flex justify-between items-center w-full text-lg font-bold text-[#111]"
                                >
                                    Solutions
                                    <FaChevronDown className={`transition-transform ${mobileSolutionsOpen ? "rotate-180 text-[#D50000]" : ""}`} size={16} />
                                </button>

                                <div className={`overflow-hidden transition-all duration-300 ${mobileSolutionsOpen ? "max-h-[500px] mt-6" : "max-h-0"}`}>
                                    <div className="flex flex-col gap-4 pl-4 border-l-2 border-[#D50000]">
                                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Core Services</p>
                                        {["Fire Systems", "Security", "Risk Audit", "PPE Supply"].map(item => (
                                            <Link key={item} href="#" className="text-gray-600 font-medium hover:text-[#D50000]">{item}</Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </nav>

                        {/* Mobile CTA */}
                        <div className="pt-4">
                            <Link href="/contact" className="flex items-center justify-center gap-3 w-full bg-[#D50000] text-white py-4 font-black uppercase tracking-widest text-sm shadow-xl shadow-red-500/20">
                                Get a Quote <FaArrowRight size={12} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

function MegaColumn({ title, items }) {
    return (
        <div className="space-y-6">
            <h3 className="text-[11px] font-black text-[#111] uppercase tracking-[2px]">{title}</h3>
            <ul className="space-y-3">
                {items.map((item, index) => (
                    <li key={index}>
                        <Link href={`/products?category=${item}`} className="text-sm text-gray-500 hover:text-[#D50000] transition-all duration-200 block group flex items-center gap-2">
                            <span className="w-0 h-[1px] bg-[#D50000] transition-all duration-300 group-hover:w-4"></span>
                            {item}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}