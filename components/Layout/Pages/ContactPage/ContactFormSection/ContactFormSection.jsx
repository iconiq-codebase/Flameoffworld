"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FaWhatsapp, FaCogs, FaShieldAlt, FaGlobe } from "react-icons/fa";

export default function ContactFormWhatsApp() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    inquiryType: "Inquiry",
    projectDetails: "",
    projectLocation: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappNumber = "977XXXXXXXXX";
    const text = `*New Industrial Inquiry*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Company:* ${formData.company}\n*Type:* ${formData.inquiryType}\n*Location:* ${formData.projectLocation}\n\n*Details:* ${formData.projectDetails}\n\n*Message:* ${formData.message}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
  };

  const inputClass = "w-full bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-red-600 transition-colors duration-300 placeholder:text-gray-400 text-gray-900 text-sm";

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16">

          {/* Left Side: Professional Context */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:w-1/3"
          >
            <p className="text-red-600 uppercase tracking-[0.4em] text-xs font-black mb-4">Request Specs</p>
            <h2 className="text-4xl font-black text-gray-900 mb-8 tracking-tighter">Project <br />Onboarding.</h2>

            <div className="space-y-8 mt-12">
              {[
                { icon: FaShieldAlt, title: "Data Privacy", desc: "Encrypted secure communication." },
                { icon: FaCogs, title: "Expert Review", desc: "Technical lead assigned within 24h." },
                { icon: FaGlobe, title: "Global Reach", desc: "Support for international deployments." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <item.icon className="text-red-600 text-lg mt-1" />
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">{item.title}</h4>
                    <p className="text-gray-500 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: The Technical Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:w-2/3 bg-[#fcfcfc] border border-gray-100 p-8 md:p-12 relative"
          >
            {/* Architectural Corner Design */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/5 [clip-path:polygon(100%_0,0_0,100%_100%)]" />

            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid md:grid-cols-2 gap-10">
                <div className="relative">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Full Name</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} className={inputClass} placeholder="John Doe" />
                </div>
                <div className="relative">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Email Address</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} className={inputClass} placeholder="john@company.com" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="relative">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Company</label>
                  <input type="text" name="company" value={formData.company} onChange={handleChange} className={inputClass} placeholder="Energy Corp" />
                </div>
                <div className="relative">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Phone Number</label>
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className={inputClass} placeholder="+1 ..." />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="relative">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Inquiry Type</label>
                  <select name="inquiryType" value={formData.inquiryType} onChange={handleChange} className={inputClass}>
                    <option value="Inquiry">General Inquiry</option>
                    <option value="Support">Technical Support</option>
                    <option value="Quote">Request for Quote</option>
                  </select>
                </div>
                <div className="relative">
                  <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Project Location</label>
                  <input type="text" name="projectLocation" value={formData.projectLocation} onChange={handleChange} className={inputClass} placeholder="City, Country" />
                </div>
              </div>

              <div className="relative">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Technical Details</label>
                <textarea name="projectDetails" rows={2} value={formData.projectDetails} onChange={handleChange} className={inputClass} placeholder="Scope of work..." />
              </div>

              <div className="relative">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Message</label>
                <textarea name="message" required rows={3} value={formData.message} onChange={handleChange} className={inputClass} placeholder="Your message here..." />
              </div>

              <motion.button
                whileHover={{ backgroundColor: "#000" }}
                type="submit"
                className="group flex items-center justify-between w-full bg-red-600 text-white font-bold uppercase tracking-[0.2em] text-xs py-6 px-10 transition-all duration-300"
              >
                <span>Initialize WhatsApp Secure Connection</span>
                <FaWhatsapp className="text-xl group-hover:rotate-12 transition-transform" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}