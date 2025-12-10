
import React from "react";

export default function SkillsSection() {
  return (
    <div className="w-full bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Compact White Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          <div className="grid md:grid-cols-2 gap-0">

            {/* Left Side - Text */}
            <div className="p-8 md:p-12 flex flex-col justify-center space-y-6 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                Grow Your <span className="text-blue-600">Skills</span><br />
                to Advance Your Career
              </h1>

              <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                Get industry-recognized certifications through our high-quality, government-sponsored courses.
              </p>
            </div>

            {/* Right Side - Image + Free Training */}
            <div className="bg-linear-to-br from-blue-50 to-cyan-50 p-8 md:p-12 flex flex-col items-center justify-center space-y-8">

              {/* Minister Image - Compact */}
              <div className="bg-white p-4 rounded-xl shadow-lg">
                <img
                  src="/homeimages/minister.png"
                  alt="PM Youth Program"
                  className="w-48 md:w-64 h-auto rounded-lg"
                />
              </div>

              {/* Free Training Text */}
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-extrabold text-blue-700">
                  100% Free Training
                </h2>

                <p className="text-base md:text-lg text-gray-700 font-medium">
                  Prime Minister Youth Skills Development Program
                </p>

                {/* Professional Button */}
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-10 py-4 rounded-full 
                                 shadow-xl hover:shadow-2xl transform hover:scale-105 
                                 transition-all duration-300">
                  Enroll Now
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

