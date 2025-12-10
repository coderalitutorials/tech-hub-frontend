

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';

import HeroSection from './HeroSection';
import Home1 from './Home1';
import TrainingPrograms from './TrainingPrograms';
import FreeCourse from './FreeCourse';
import StudentReviews from './StudentReviews';
import FAQ from './FAQ';
import Contact from './Contact';
import OurPartners from './OurPartners';

export default function Home() {
  const [current, setCurrent] = useState(0);

  const images = [
    "/homeimages/paid.png",
    "/homeimages/paid1.png",
    "/homeimages/techhub.png",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % images.length);

  return (
    <>
      <section className="bg-gradient-to-b from-blue-50 to-white pt-12 pb-20">
        <div className="max-w-7xl mx-auto mt-16 px-6">

          {/* GRID — LEFT TEXT + NAVTTC | RIGHT CAROUSEL */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* LEFT — CONTENT */}
            <div className="text-center lg:text-left">

              {/* Badge */}
              <div className="mb-8">
                <span className="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-3 rounded-full text-sm font-bold shadow-lg">
                  <Sparkles className="w-5 h-5" />
                  QUETTA Ka #1 IT Institute
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 leading-tight">
                TECH HUB
                <span className="block text-4xl md:text-5xl text-blue-600 mt-2">
                  QUETTA
                </span>
              </h1>

              <p className="text-lg text-gray-600 mb-10 font-medium">
                Government Approved • 100% Job Placement • Real Skills
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-start items-center mb-8">
                <Link to="/apply" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto group bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-12 py-4 rounded-full shadow-2xl hover:shadow-blue-600/40 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3">
                    Apply Now
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition" />
                  </button>
                </Link>

                <a
                  href="https://wa.me/92300662815"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <button className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-12 py-4 rounded-full shadow-2xl hover:scale-105 transition flex items-center justify-center gap-3">
                    <Zap className="w-6 h-6" />
                    WhatsApp Chat
                  </button>
                </a>
              </div>

              {/* ⭐ NAVTTC IMAGE — FULL WIDTH + RESPONSIVE + GAP FIX ⭐ */}
              <div className="mt-2">
                <img
                  src="/homeimages/navttc.png"
                  alt="Government Approved"
                  className="mx-auto lg:mx-0 w-full h-31 max-w-xl rounded-2xl shadow-2xl"
                />
              </div>

            </div>

            {/* RIGHT — IMAGE CAROUSEL */}
            <div>
              <div className="relative max-w-xl mx-auto">
                <div className="overflow-hidden rounded-3xl shadow-2xl border-8 border-white">
                  <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${current * 100}%)` }}
                  >
                    {images.map((img, i) => (
                      <div key={i} className="w-full flex-shrink-0">
                        <img
                          src={img}
                          alt="Tech Hub"
                          className="w-full h-64 sm:h-72 md:h-80 object-cover"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2.5 rounded-full shadow-lg"
                >
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <button
                  onClick={nextSlide}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2.5 rounded-full shadow-lg"
                >
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Dots */}
                <div className="flex justify-center gap-2 mt-5">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`h-2 rounded-full transition-all ${
                        current === i ? "bg-blue-600 w-8" : "bg-gray-400 w-2"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* OTHER COMPONENTS */}
      <HeroSection />
      <FreeCourse />
      <Home1 />
      <TrainingPrograms />
      <StudentReviews />
      <FAQ />
      <Contact />
      {/* <OurPartners /> */}
    </>
  );
}


















































































      {/* Stats */}
              {/* <div className="grid grid-cols-3 gap-6 max-w-sm lg:max-w-md mx-auto lg:mx-0">
                <div className="bg-white rounded-2xl py-7 shadow-lg">
                  <h3 className="text-4xl font-bold text-blue-600">5000+</h3>
                  <p className="text-gray-600 mt-1">Students</p>
                </div>
                <div className="bg-white rounded-2xl py-7 shadow-lg">
                  <h3 className="text-4xl font-bold text-green-600">100%</h3>
                  <p className="text-gray-600 mt-1">Placement</p>
                </div>
                <div className="bg-white rounded-2xl py-7 shadow-lg">
                  <h3 className="text-4xl font-bold text-purple-600">50+</h3>
                  <p className="text-gray-600 mt-1">Trainers</p>
                </div>
              </div> */}