"use client";

import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Link from "next/link";

const SLIDE_DURATION = 5000;

const slides = [
  {
    id: 1,
    image: "/images/homepage/hero-section/slide1.jpg",
    subtitle: "Safety Engineered",
    title: "Engineering Safety Solutions",
    description:
      "Delivering advanced fire protection and industrial safety systems worldwide.",
  },
  {
    id: 2,
    image: "/images/homepage/hero-section/slide2.jpg",
    subtitle: "Global Presence",
    title: "Industrial Protection Systems",
    description:
      "Comprehensive security systems across critical infrastructure sectors.",
  },
  {
    id: 3,
    image: "/images/homepage/hero-section/slide3.jpg",
    subtitle: "Innovation First",
    title: "Reliability Meets Innovation",
    description:
      "High-performance engineering tailored for modern industrial challenges.",
  },
];

export default function HomeHero() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  // Auto Progress Timer
  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + 100 / (SLIDE_DURATION / 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [current]);

  const prevSlide = () =>
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  const nextSlide = () =>
    setCurrent(current === slides.length - 1 ? 0 : current + 1);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
        >
          {/* Background Image */}
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-20 lg:px-32 max-w-7xl mx-auto w-full">
            <p
              className={`text-[#D50000] font-black uppercase tracking-[0.3em] text-xs md:text-sm mb-2 transform transition-transform duration-700 delay-300 ${index === current ? "translate-y-0" : "translate-y-full"
                }`}
            >
              {slide.subtitle}
            </p>

            <h1
              className={`text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase leading-tight mb-6 transform transition-transform duration-1000 delay-500 ${index === current ? "translate-y-0" : "translate-y-[120%]"
                }`}
            >
              {slide.title.split(" ").map((word, i) => (
                <span key={i}>
                  {i === 1 ? (
                    <span className="text-[#D50000]">{word} </span>
                  ) : (
                    word + " "
                  )}
                </span>
              ))}
            </h1>

            <p
              className={`text-gray-300 max-w-xl mb-10 text-base md:text-lg leading-relaxed transition-all duration-1000 delay-700 ${index === current
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-10"
                }`}
            >
              {slide.description}
            </p>

            <div
              className={`flex flex-wrap gap-5 transition-all duration-1000 delay-[900ms] ${index === current
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
                }`}
            >
              <Link
                href="/products"
                className="group relative bg-[#D50000] text-white px-10 py-4 font-bold uppercase tracking-widest overflow-hidden"
              >
                <span className="relative z-10">Our Solutions</span>
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </Link>

              <Link
                href="/contact"
                className="border border-white/30 backdrop-blur-sm text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <div className="absolute bottom-12 right-8 md:right-20 z-20 flex items-center gap-4">
        <button
          onClick={prevSlide}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#D50000] hover:border-[#D50000] transition-all duration-300"
        >
          <FaChevronLeft size={14} />
        </button>
        <button
          onClick={nextSlide}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#D50000] hover:border-[#D50000] transition-all duration-300"
        >
          <FaChevronRight size={14} />
        </button>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-12 left-8 md:left-20 z-20 flex gap-6 items-end">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrent(index)}
            className="group flex flex-col items-start gap-2"
          >
            <span
              className={`text-[10px] font-bold transition-colors duration-300 ${index === current ? "text-white" : "text-white/40"
                }`}
            >
              0{index + 1}
            </span>
            <div className="w-12 md:w-24 h-[3px] bg-white/20 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-[#D50000]"
                style={{
                  width:
                    index === current
                      ? `${progress}%`
                      : index < current
                        ? "100%"
                        : "0%",
                  transition: index === current ? "none" : "width 0.5s ease-out",
                }}
              />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
