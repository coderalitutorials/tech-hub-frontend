import React from 'react';
import { Laptop, Users, GraduationCap, ArrowRight } from 'lucide-react';

export default function TrainingPrograms() {
  return (
    <div className="w-full py-16 px-6 bg-gray-100">
      <div className="max-w-7xl mx-auto">

        {/* Main Card with Animation on Scroll */}
        <div className="grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl
                        transform transition-all duration-1000 hover:shadow-3xl
                        animate-in fade-in slide-in-from-bottom-10 duration-1000">

          {/* LEFT SIDE - Blue Panel */}
          <div className="bg-linear-to-br from-blue-600 to-blue-700 text-white p-12 lg:p-20 
                          flex flex-col justify-center space-y-10
                          transform transition-all duration-700 hover:scale-[1.02] hover:shadow-2xl">
            
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight
                           transform transition-all duration-700 hover:translate-x-4">
              TRAINING<br />
              <span className="text-yellow-300">PROGRAMS</span>
            </h1>

            <p className="text-lg lg:text-xl leading-relaxed opacity-90
                           transform transition-all duration-500 delay-200">
              At Tech Hub Innovation, learn from top professionals with our short courses in 
              web development, MERN stack, cloud computing, AWS cloud, UI Design, and cybersecurity. 
              We prepare students for a future that supports economic growth and aim to foster an 
              entrepreneurial mindset. Our flagship offerings lay the groundwork for various freelancing 
              opportunities, helping you build multiple income streams in the tech industry.
            </p>

            {/* Animated Button */}
            <button className="group w-fit bg-white text-blue-700 font-bold text-lg px-10 py-5 
                               rounded-xl shadow-xl flex items-center gap-4
                               transform transition-all duration-500 hover:scale-110 hover:bg-yellow-300 
                               hover:text-blue-800 hover:shadow-2xl hover:-translate-y-1">
              Find Out More
              <ArrowRight className="w-6 h-6 group-hover:translate-x-6 transition-transform duration-500" />
            </button>
          </div>

          {/* RIGHT SIDE - Dark Panel with 3 Animated Boxes */}
          <div className="bg-linear-to-bl from-gray-900 to-gray-800 text-white p-12 lg:p-20 
                          flex flex-col justify-center space-y-16">

            {/* Box 1 */}
            <div className="flex items-center gap-6 group cursor-pointer
                            transform transition-all duration-500 hover:translate-x-8 hover:scale-105">
              <div className="bg-blue-500 p-6 rounded-2xl shadow-2xl 
                              transform transition-all duration-500 group-hover:rotate-12 group-hover:bg-blue-400">
                <Laptop className="w-14 h-14" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-extrabold
                             transform transition-all duration-500 group-hover:text-yellow-300">
                Diverse Short Courses
              </h3>
            </div>

            {/* Box 2 */}
            <div className="flex items-center gap-6 group cursor-pointer
                            transform transition-all duration-500 hover:translate-x-8 hover:scale-105">
              <div className="bg-blue-500 p-6 rounded-2xl shadow-2xl 
                              transform transition-all duration-500 group-hover:-rotate-12 group-hover:bg-cyan-400">
                <Users className="w-14 h-14" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-extrabold
                             transform transition-all duration-500 group-hover:text-yellow-300">
                Learn from Industry Experts
              </h3>
            </div>

            {/* Box 3 */}
            <div className="flex items-center gap-6 group cursor-pointer
                            transform transition-all duration-500 hover:translate-x-8 hover:scale-105">
              <div className="bg-blue-500 p-6 rounded-2xl shadow-2xl 
                              transform transition-all duration-500 group-hover:rotate-12 group-hover:bg-purple-500">
                <GraduationCap className="w-14 h-14" />
              </div>
              <div>
                <h3 className="text-3xl lg:text-4xl font-extrabold leading-tight
                               transform transition-all duration-500 group-hover:text-yellow-300">
                  Student-<br />Centric Training
                </h3>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}