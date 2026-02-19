"use client";

export default function PrivacyPolicyPage() {
    const sections = [
        { id: "collection", title: "1. Information Collection" },
        { id: "usage", title: "2. How We Use Data" },
        { id: "cookies", title: "3. Cookies & Tracking" },
        { id: "security", title: "4. Data Security" },
        { id: "third-party", title: "5. Third-Party Services" },
        { id: "rights", title: "6. Your Rights" },
        { id: "contact", title: "7. Contact" },
    ];

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            window.scrollTo({
                top: element.offsetTop - 100,
                behavior: "smooth",
            });
        }
    };

    return (
        <section className="bg-white text-[#1a1a1a] min-h-screen pb-32 pt-40">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">

                {/* HEADER */}
                <div className="border-b border-gray-200 pb-12 mb-16">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-[1px] w-10 bg-red-600" />
                        <span className="text-red-600 font-bold text-[10px] uppercase tracking-[0.5em]">
                            Compliance Document v2.0
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-8">
                        Privacy <span className="text-gray-300">Policy</span>
                    </h1>
                    <p className="max-w-2xl text-gray-500 text-lg leading-relaxed">
                        This document outlines the protocols for data governance and privacy protection at
                        our engineering firm. We ensure transparency in how intelligence is gathered and secured.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-16">

                    {/* SIDEBAR */}
                    <aside className="lg:col-span-3 hidden lg:block">
                        <div className="sticky top-32 space-y-1">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-6">Contents</p>
                            {sections.map((section) => (
                                <button
                                    key={section.id}
                                    onClick={() => scrollToSection(section.id)}
                                    className="block w-full text-left py-2 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-red-600 transition-colors border-l border-gray-100 hover:border-red-600 pl-4"
                                >
                                    {section.title}
                                </button>
                            ))}
                            <div className="mt-12 p-6 bg-gray-50 border border-gray-100">
                                <p className="text-[10px] font-mono text-gray-400 leading-tight">
                                    DOC_REF: PP-2026-DXB <br />
                                    STATUS: ACTIVE
                                </p>
                            </div>
                        </div>
                    </aside>

                    {/* MAIN CONTENT */}
                    <main className="lg:col-span-9 space-y-24">

                        {/* 1. Collection */}
                        <section id="collection" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">1.0 Information We Collect</h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="p-8 border border-gray-100 hover:border-gray-200 transition-colors">
                                    <h3 className="text-xs font-bold uppercase mb-4 tracking-widest">Active Intelligence</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        Personal identity markers including names, corporate email addresses, and telecommunication data
                                        provided through formal inquiry channels.
                                    </p>
                                </div>
                                <div className="p-8 border border-gray-100 hover:border-gray-200 transition-colors">
                                    <h3 className="text-xs font-bold uppercase mb-4 tracking-widest">Passive Analytics</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        System-level data including IP protocols, browser architecture, and navigational metadata
                                        utilized for infrastructure optimization.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* 2. Usage */}
                        <section id="usage" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">2.0 Utilization Protocols</h2>
                            <div className="space-y-4">
                                {[
                                    "Maintenance of safety-critical service delivery",
                                    "Execution of technical support and engineering inquiries",
                                    "Dissemination of regulatory updates and intelligence",
                                    "Optimization of digital interface performance"
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 items-start py-4 border-b border-gray-50">
                                        <span className="text-[10px] font-mono text-gray-300">0{i + 1}</span>
                                        <p className="text-gray-700 text-sm font-medium">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* 3. Cookies & Tracking */}
                        <section id="cookies" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">3.0 Cookies & Tracking</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                We use cookies and similar technologies to enhance user experience, analyze traffic,
                                and personalize content. Users may configure browser settings to manage cookies or opt out.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                Tracking technologies are also employed for performance metrics, security monitoring,
                                and service optimization.
                            </p>
                        </section>

                        {/* 4. Security */}
                        <section id="security" className="scroll-mt-32 p-10 bg-[#0a0a0a] text-white">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-500 mb-6">4.0 Data Security Standards</h2>
                            <p className="text-gray-400 leading-relaxed mb-8 max-w-xl">
                                AES-256 encryption and multi-layered firewall protocols protect all data assets
                                against unauthorized access, tampering, or exfiltration.
                            </p>
                            <div className="flex gap-8 opacity-50 grayscale contrast-125">
                                <div className="text-[10px] font-mono border border-white/20 px-3 py-1">ISO_27001</div>
                                <div className="text-[10px] font-mono border border-white/20 px-3 py-1">GDPR_COMPLIANT</div>
                                <div className="text-[10px] font-mono border border-white/20 px-3 py-1">AES_256</div>
                            </div>
                        </section>

                        {/* 5. Third-Party Services */}
                        <section id="third-party" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">5.0 Third-Party Services</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                Trusted third-party providers may access certain information for hosting, analytics,
                                email communications, and technical support. All providers comply with strict security and privacy protocols.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                No data is sold to external entities. Third-party sharing is limited to service functionality only.
                            </p>
                        </section>

                        {/* 6. Your Rights */}
                        <section id="rights" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">6.0 Your Rights</h2>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                                <li>Right to access personal data we hold about you.</li>
                                <li>Right to request correction or deletion of your data.</li>
                                <li>Right to restrict or object to certain processing activities.</li>
                                <li>Right to withdraw consent at any time where applicable.</li>
                            </ul>
                        </section>

                        {/* 7. Contact */}
                        <section id="contact" className="scroll-mt-32 pt-12 border-t border-gray-200">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-8">7.0 Formal Inquiries</h2>
                            <div className="grid md:grid-cols-3 gap-12">
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-gray-400 mb-2">Digital</p>
                                    <p className="text-sm font-semibold">compliance@company.com</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-gray-400 mb-2">Telecommunication</p>
                                    <p className="text-sm font-semibold">+971 4 123 4567</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-gray-400 mb-2">Corporate HQ</p>
                                    <p className="text-sm font-semibold leading-relaxed">Level 42, Emirates Towers<br />Dubai, UAE</p>
                                </div>
                            </div>
                        </section>

                        {/* Footer */}
                        <footer className="pt-16">
                            <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                                Document Last Modified: 19 FEB 2026 // 13:13 UTC
                            </p>
                        </footer>

                    </main>
                </div>
            </div>
        </section>
    );
}
