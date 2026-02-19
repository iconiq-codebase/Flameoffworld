"use client";

export default function TermsOfServicePage() {
    const sections = [
        { id: "acceptance", title: "1. Acceptance of Terms" },
        { id: "service-usage", title: "2. Use of Services" },
        { id: "account", title: "3. Account Responsibilities" },
        { id: "restrictions", title: "4. Restrictions" },
        { id: "content", title: "5. User Content & IP" },
        { id: "liability", title: "6. Limitation of Liability" },
        { id: "termination", title: "7. Termination" },
        { id: "governing-law", title: "8. Governing Law" },
        { id: "contact", title: "9. Contact Information" },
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
                            Corporate Legal v2.0
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-8">
                        Terms of <span className="text-gray-300">Service</span>
                    </h1>
                    <p className="max-w-2xl text-gray-500 text-lg leading-relaxed">
                        These Terms of Service govern your access to and use of our website, services, and products.
                        By using our services, you agree to comply with these terms.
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
                                    DOC_REF: TOS-2026-DXB <br />
                                    STATUS: ACTIVE
                                </p>
                            </div>
                        </div>
                    </aside>

                    {/* MAIN CONTENT */}
                    <main className="lg:col-span-9 space-y-24">

                        {/* 1. Acceptance */}
                        <section id="acceptance" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">1.0 Acceptance of Terms</h2>
                            <p className="text-gray-700 leading-relaxed">
                                By accessing or using our services, you acknowledge that you have read, understood,
                                and agree to be bound by these Terms of Service.
                            </p>
                        </section>

                        {/* 2. Service Usage */}
                        <section id="service-usage" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">2.0 Use of Services</h2>
                            <p className="text-gray-700 leading-relaxed">
                                You agree to use our services in compliance with all applicable laws and regulations.
                                Services are provided for lawful purposes only.
                            </p>
                        </section>

                        {/* 3. Account Responsibilities */}
                        <section id="account" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">3.0 Account Responsibilities</h2>
                            <p className="text-gray-700 leading-relaxed">
                                Users are responsible for maintaining the confidentiality of account credentials
                                and for all activities occurring under their account.
                            </p>
                        </section>

                        {/* 4. Restrictions */}
                        <section id="restrictions" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">4.0 Restrictions</h2>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                                <li>No unauthorized access, scraping, or reverse engineering of services.</li>
                                <li>Prohibited from transmitting malware, spam, or harmful content.</li>
                                <li>No infringement of intellectual property rights of the company or third parties.</li>
                            </ul>
                        </section>

                        {/* 5. User Content & IP */}
                        <section id="content" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">5.0 User Content & Intellectual Property</h2>
                            <p className="text-gray-700 leading-relaxed">
                                Any content submitted by users remains their responsibility. The company retains all rights
                                to proprietary content, logos, trademarks, and software.
                            </p>
                        </section>

                        {/* 6. Limitation of Liability */}
                        <section id="liability" className="scroll-mt-32 p-10 bg-[#0a0a0a] text-white">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-500 mb-6">6.0 Limitation of Liability</h2>
                            <p className="text-gray-400 leading-relaxed mb-4">
                                The company shall not be liable for indirect, incidental, or consequential damages arising from use of the services.
                            </p>
                            <p className="text-gray-400 leading-relaxed">
                                Users agree to hold the company harmless from claims, damages, or expenses related to misuse of services.
                            </p>
                        </section>

                        {/* 7. Termination */}
                        <section id="termination" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">7.0 Termination</h2>
                            <p className="text-gray-700 leading-relaxed">
                                The company may suspend or terminate user access at any time for violations of these Terms or applicable law.
                            </p>
                        </section>

                        {/* 8. Governing Law */}
                        <section id="governing-law" className="scroll-mt-32">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-6">8.0 Governing Law</h2>
                            <p className="text-gray-700 leading-relaxed">
                                These Terms shall be governed by and interpreted in accordance with the laws of the United Arab Emirates.
                                Disputes shall be resolved in UAE courts.
                            </p>
                        </section>

                        {/* 9. Contact */}
                        <section id="contact" className="scroll-mt-32 pt-12 border-t border-gray-200">
                            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-red-600 mb-8">9.0 Contact Information</h2>
                            <div className="grid md:grid-cols-3 gap-12">
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-gray-400 mb-2">Email</p>
                                    <p className="text-sm font-semibold">legal@company.com</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-gray-400 mb-2">Phone</p>
                                    <p className="text-sm font-semibold">+971 4 123 4567</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-gray-400 mb-2">Address</p>
                                    <p className="text-sm font-semibold leading-relaxed">Level 42, Emirates Towers<br />Dubai, UAE</p>
                                </div>
                            </div>
                        </section>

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
