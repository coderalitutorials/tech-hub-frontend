



import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  { name: "Ali Raza", review: "Tech-Hub has become my go-to place for staying updated with today's tech trends. The website is meticulously organized.", image: "/homeimages/aliraza.jpg" },
  { name: "Hamid Ali", review: "Best institute in Faisalabad! Sir Bilal's teaching is amazing. Got job in just 2 months after MERN.", image: "/homeimages/hamidali.jpg" },
  { name: "Ayesha Siddiqua", review: "Ma'am Sobia is the best UI/UX teacher! From zero to pro in 4 months. Got 3 job offers!", image: "/homeimages/ayesha.jpg" },
  { name: "Ahmad Ali", review: "Now earning $1500/month as freelance Flutter developer. Best decision ever!", image: "/homeimages/ahmadali.jpg" },
  { name: "Sana Fatima", review: "Digital Marketing course changed my life! Got 5 clients in first month.", image: "/homeimages/sana.jpg" },
 
];

export default function StudentReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Auto slide every 3.5 seconds
  useEffect(() => {
    if (isHovered) return;
    timeoutRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 3500);
    return () => clearInterval(timeoutRef.current);
  }, [isHovered]);

  const next = () => setCurrentIndex((prev) => (prev + 1) % reviews.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="py-16 md:py-24 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900">
            Student <span className="text-blue-600">Testimonials</span>
          </h2>
          <p className="text-lg text-gray-600 mt-3">Real Success Stories from Real Students</p>
        </div>

        {/* RESPONSIVE 3 CARDS PER ROW */}
        <div 
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Show 3 reviews at a time */}
            {[0, 1, 2].map((offset) => {
              const index = (currentIndex + offset) % reviews.length;
              const review = reviews[index];
              return (
                <div
                  key={index}
                  className="bg-linear-to-br from-blue-600 to-cyan-600 rounded-3xl shadow-xl overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
                >
                  <div className="p-8 text-center">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-white shadow-lg mb-5"
                      loading="lazy"
                    />
                    <h3 className="text-xl font-bold text-white mb-3">{review.name}</h3>
                    <div className="flex justify-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-white/90 text-sm leading-relaxed italic">
                      "{review.review}"
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm hover:bg-white p-3 rounded-full shadow-xl transition-all hidden lg:block"
          >
            <ChevronLeft className="w-8 h-8 text-blue-600" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm hover:bg-white p-3 rounded-full shadow-xl transition-all hidden lg:block"
          >
            <ChevronRight className="w-8 h-8 text-blue-600" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-10">
            {Array(Math.ceil(reviews.length / 3)).map((_, i) => (
              <div
                key={i}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === Math.floor(currentIndex / 3) ? 'bg-blue-600 w-10' : 'bg-gray-300 w-2.5'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}