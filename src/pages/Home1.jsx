

'use client';

import React, { useState } from 'react';
import { ChevronRight, User, Timer, Bookmark } from 'lucide-react';

const infoCards = [
  {
    id: 1,
    icon: User,
    title: "Learn From Experts",
    description: "We Collaborate with industry leaders who take care in delivering high-quality education",
    gradient: "from-blue-500 to-blue-700"
  },
  {
    id: 2,
    icon: Timer,
    title: "Tailored Learning Schedules",
    description: "Discover courses designed to fit your life, with flexible learning options that empower you to pursue your IT career goals on your own terms.",
    gradient: "from-sky-500 to-cyan-600"
  },
  {
    id: 3,
    icon: Bookmark,
    title: "Professional Certification",
    description: "When you complete the class or course, you will get a certificate that is recognized in the world.",
    gradient: "from-purple-500 to-indigo-600"
  }
];

export default function CoursesSection() {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section className="py-16 px-6 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            High Quality Class and Courses.
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Reach industry standards and quality with our top-notch courses. Get certified by industry experts and enhance your skills. Our courses are designed to provide you with the knowledge and experience needed to excel in your career. Join us to gain practical skills, industry recognition, and a competitive edge in the job market.
          </p>
        </div>

        {/* Layout: Left Cards | Right Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side – Info Cards */}
          <div className="space-y-8">
            {infoCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  onClick={() => setActiveCard(activeCard === card.id ? null : card.id)}
                  className={`relative group cursor-pointer rounded-2xl overflow-hidden bg-white shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2
                    ${activeCard === card.id ? 'ring-4 ring-blue-400 shadow-2xl scale-[1.02]' : ''}
                  `}
                >
                  {/* Top Gradient Bar */}
                  <div className={`h-1 bg-linear-to-r ${card.gradient}`} />

                  <div className="p-8 flex items-start gap-6">
                    {/* Icon Circle */}
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl bg-linear-to-br ${card.gradient}`}>
                      <Icon className="w-10 h-10" />
                    </div>

                    {/* Text Content */}
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
                        {card.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {card.description}
                      </p>

                      {/* Explore Text */}
                      <div className={`mt-6 flex items-center text-blue-600 font-semibold transition-all opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-2
                        ${activeCard === card.id ? 'opacity-100 translate-x-2' : ''}
                      `}>
                        Explore More
                        <ChevronRight className="ml-2 w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  {/* Active Background Glow */}
                  {activeCard === card.id && (
                    <div className={`absolute inset-0 bg-linear-to-r ${card.gradient} opacity-10 pointer-events-none`} />
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Side – Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                alt="Students learning"
                className="w-full h-150 object-cover hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white px-8 py-4 rounded-2xl shadow-2xl text-lg font-bold transform -rotate-3deg]">
              5000+ Students Certified
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}