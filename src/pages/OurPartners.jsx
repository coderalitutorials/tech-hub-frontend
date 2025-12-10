import React from 'react';
import { motion } from 'framer-motion';

export default function OurPartners() {
  return (
    <>
      {/* Pure White Background - No Extra Space */}
      <section className="py-10 md:py-12 bg-white">
        <div className="max-w-4xl mx-auto px-5 text-center">

          {/* Compact Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-8"
          >
            Our <span className="text-blue-600">Partners</span>
          </motion.h1>

          {/* 2 Partners - Super Compact */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-14">

            {/* NAVTTC */}
            <motion.div whileHover={{ y: -10, scale: 1.06 }} className="group">
              <div className="bg-white rounded-2xl shadow-md p-5 md:p-7 border border-gray-200 
                              transition-all duration-400 group-hover:shadow-2xl group-hover:border-blue-400">
                <motion.img
                  src="/homeimages/NAVV.jpg"
                  alt="NAVTTC"
                  className="w-40 h-40 md:w-48 md:h-48 object-contain"
                  animate={{ scale: [1, 1.07, 1], y: [0, -4, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>

            {/* PSEB */}
            <motion.div whileHover={{ y: -10, scale: 1.06 }} className="group">
              <div className="bg-white rounded-2xl shadow-md p-5 md:p-7 border border-gray-200 
                              transition-all duration-400 group-hover:shadow-2xl group-hover:border-blue-400">
                <motion.img
                  src="/homeimages/pseb.png"
                  alt="PSEB"
                  className="w-40 h-40 md:w-48 md:h-48 object-contain"
                  animate={{ scale: [1, 1.08, 1], y: [0, -5, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                />
              </div>
            </motion.div>

          </div>

          {/* Copyright - Bilkul Last Line Tak - No Gap Below */}
          <div className="mt-8 md:mt-10 pb-6">
            <p className="text-gray-700 font-medium text-sm md:text-base">
              2025 © Copyright 
              <span className="text-blue-600 font-bold mx-2">TECH-HUB</span>
              <span className="text-gray-500 mx-1">|</span>
              Design By 
              <a href="https://jakba.com" target="_blank" rel="noopener noreferrer"
                 className="text-blue-600 font-bold hover:underline">
                Jakba.com
              </a>
            </p>
          </div>

        </div>
      </section>
    </>
  );
}