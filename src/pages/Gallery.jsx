// import React from 'react';
// import { motion } from 'framer-motion';
// import { Sparkles, ArrowRight } from 'lucide-react';

// export default function Gallery() {
//   return (
//     <>
//       {/* TOP HERO SECTION */}
//       <section className="py-20 md:py-28 bg-linear-to-br from-blue-600 via-blue-700 to-cyan-600 text-white text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="max-w-5xl mx-auto px-6"
//         >
//           <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
//             Welcome to <span className="text-yellow-300 drop-shadow-lg">TechHub Institute</span>
//           </h1>
//           <motion.p
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.4 }}
//             className="text-xl md:text-2xl font-light max-w-3xl mx-auto opacity-95"
//           >
//             Your gateway to innovation and technology excellence
//           </motion.p>
//         </motion.div>
//       </section>

//       {/* ABOUT SECTION WITH IMAGE */}
//       <section className="py-16 md:py-24 bg-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             <motion.div
//               initial={{ opacity: 0, x: -60 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.8 }}
//             >
//               <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
//                 Empowering the <span className="text-blue-600">Future</span> 
//               </h2>
//               <p className="text-lg text-gray-700 leading-relaxed">
//                 At Tech Hub Institute, we foster innovation and offer programs to provide the latest in tech education
//                 and hands-on experience. Join us to enhance your skills in a collaborative environment.
//               </p>
//               <p className="text-lg text-gray-700 mt-5 leading-relaxed">
//                 Our mission is to bridge theory and practice, preparing students for the tech industry with
//                 state-of-the-art facilities and experienced faculty.
//               </p>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.8 }}
//               className="rounded-3xl overflow-hidden shadow-2xl"
//             >
//               <img 
//                 src="/homeimages/front.jpg" 
//                 alt="TechHub Campus"
//                 className="w-full h-full object-cover hover:scale-110 transition duration-1000"
//               />
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* GALLERY HEADING + PARA */}
//       <section className="py-16 bg-gray-50 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="max-w-4xl mx-auto px-6"
//         >
//           <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
//             Meet Our  Instructors<span className="text-blue-600">Expert</span> </h2>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//            Our faculty comprises seasoned professionals and industry leaders who bring a wealth of knowledge and practical experience to the classroom. They are dedicated to mentoring and guiding our students to achieve their fullest potential. Learn from the best and become a part of our thriving tech community.
//       <br />
// Our instructors are not just teachers but mentors who are passionate about technology and education. They continuously update the curriculum to reflect the latest industry trends and innovations, ensuring that our students receive relevant and up-to-date knowledge.
//           </p>
//         </motion.div>
//       </section>

//       {/* PHOTO GALLERY GRID - 3 PER ROW */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//             {[
//               "/homeimages/pic1.jpg", "/homeimages/pic2.jpg", "/homeimages/pic3.jpg",
//               "/homeimages/pic4.jpg", "/homeimages/pic5.jpg", "/homeimages/pic6.jpg",
//               "/homeimages/pic7.jpg", "/homeimages/pic8.jpg", "/homeimages/pic9.jpg"
//             ].map((src, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 40 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: i * 0.1 }}
//                 whileHover={{ 
//                   scale: 1.08, 
//                   y: -15,
//                   boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
//                 }}
//                 className="group relative rounded-2xl overflow-hidden shadow-xl cursor-pointer"
//               >
//                 <img 
//                   src={src} 
//                   alt={`Gallery ${i+1}`}
//                   className="w-full h-80 object-cover group-hover:scale-120 transition duration-700"
//                 />
//                 <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end">
//                   <div className="p-6 text-white">
//                     <h3 className="text-xl font-bold">Batch 2025 Graduation</h3>
//                     <p className="text-sm opacity-90">Celebrating new beginnings</p>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ABOUT TECHHUB SECTION */}
//       <section className="py-20 bg-linear-to-r from-blue-600 to-cyan-500 text-white">
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 1 }}
//           className="max-w-5xl mx-auto px-6 text-center"
//         >
//           <h2 className="text-5xl md:text-6xl font-extrabold mb-10">
//             About <span className="text-yellow-300">TechHub Institute</span>
//           </h2>
//           <p className="text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto opacity-95">
//             Tech Hub Institute is more than just a place of learning; it's a thriving ecosystem where technology meets creativity. Our state-of-the-art facilities, experienced faculty, and a wide network of industry professionals ensure that our students receive the best education and opportunities. Whether you are a beginner or an advanced learner, we have something for everyone. Come and be a part of the future with Tech Hub Institute.


//           </p>
//           <p className="text-xl mt-8 max-w-4xl mx-auto opacity-90">
//             We offer a range of programs in software development, data science, artificial intelligence, cybersecurity, and more. Our alumni have gone on to work for leading tech companies, and many have started their own successful ventures. Join us and be inspired to innovate and excel in the tech world.
//           </p>

//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.95 }}
//             className="mt-12 bg-white text-blue-600 font-bold px-12 py-5 rounded-full text-xl shadow-2xl flex items-center gap-3 mx-auto hover:shadow-white/50 transition"
//           >
//             Join Us Today <ArrowRight className="w-7 h-7" />
//           </motion.button>
//         </motion.div>
//       </section>

//       {/* COPYRIGHT */}
//       <div className="bg-gray-900 text-white py-10 text-center">
//         <p className="text-lg font-medium">
//           2025 © Copyright 
//           <span className="text-cyan-400 font-bold mx-2">TECH-HUB</span>
//           <span className="text-gray-500 mx-2">|</span>
//           Design By 
//           <a href="https://jakba.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 font-bold hover:underline">
//             Jakba.com
//           </a>
//         </p>
//       </div>
//     </>
//   );
// }




import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Gallery() {
  return (
    <div className="overflow-x-hidden">
      {/* TOP HERO SECTION */}
      <section className="py-20 md:py-28 bg-linear-to-br from-blue-600 via-blue-700 to-cyan-600 text-white text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto px-6"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
            Welcome to <span className="text-yellow-300 drop-shadow-lg">TechHub Institute</span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl font-light max-w-3xl mx-auto opacity-95"
          >
            Your gateway to innovation and technology excellence
          </motion.p>
        </motion.div>
      </section>

      {/* ABOUT SECTION WITH IMAGE */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                Empowering the <span className="text-blue-600">Future</span>
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                At Tech Hub Institute, we foster innovation and offer programs to provide the latest in tech education
                and hands-on experience. Join us to enhance your skills in a collaborative environment.
              </p>
              <p className="text-lg text-gray-700 mt-5 leading-relaxed">
                Our mission is to bridge theory and practice, preparing students for the tech industry with
                state-of-the-art facilities and experienced faculty.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="rounded-3xl overflow-hidden shadow-2xl w-full"
            >
              <img 
                src="/homeimages/front.jpg" 
                alt="TechHub Campus"
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* GALLERY HEADING + PARA */}
      <section className="py-16 bg-gray-50 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto px-6"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Meet Our <span className="text-blue-600">Expert Instructors</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our faculty comprises seasoned professionals and industry leaders who bring a wealth of knowledge and practical experience to the classroom. They are dedicated to mentoring and guiding our students to achieve their fullest potential. Learn from the best and become a part of our thriving tech community.
            <br />
            Our instructors are not just teachers but mentors who are passionate about technology and education. They continuously update the curriculum to reflect the latest industry trends and innovations, ensuring that our students receive relevant and up-to-date knowledge.
          </p>
        </motion.div>
      </section>

      {/* PHOTO GALLERY GRID */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "/homeimages/pic1.jpg", "/homeimages/pic2.jpg", "/homeimages/pic3.jpg",
              "/homeimages/pic4.jpg", "/homeimages/pic5.jpg", "/homeimages/pic6.jpg",
              "/homeimages/pic7.jpg", "/homeimages/pic8.jpg", "/homeimages/pic9.jpg"
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  boxShadow: "0 15px 30px rgba(0,0,0,0.15)"
                }}
                className="group relative rounded-2xl overflow-hidden shadow-xl cursor-pointer w-full"
              >
                <img 
                  src={src} 
                  alt={`Gallery ${i+1}`}
                  className="w-full h-60 sm:h-64 md:h-72 lg:h-80 object-cover transition-transform duration-500 sm:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end">
                  <div className="p-4 sm:p-6 text-white">
                    <h3 className="text-lg font-bold">Batch 2025 Graduation</h3>
                    <p className="text-sm opacity-90">Celebrating new beginnings</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT TECHHUB SECTION */}
      <section className="py-20 bg-linear-to-r from-blue-600 to-cyan-500 text-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-5xl mx-auto px-6 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold mb-10">
            About <span className="text-yellow-300">TechHub Institute</span>
          </h2>
          <p className="text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto opacity-95">
            Tech Hub Institute is more than just a place of learning; it's a thriving ecosystem where technology meets creativity. Our state-of-the-art facilities, experienced faculty, and a wide network of industry professionals ensure that our students receive the best education and opportunities. Whether you are a beginner or an advanced learner, we have something for everyone. Come and be a part of the future with Tech Hub Institute.
          </p>
          <p className="text-xl mt-8 max-w-4xl mx-auto opacity-90">
            We offer a range of programs in software development, data science, artificial intelligence, cybersecurity, and more. Our alumni have gone on to work for leading tech companies, and many have started their own successful ventures. Join us and be inspired to innovate and excel in the tech world.
          </p>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 bg-white text-blue-600 font-bold px-12 py-5 rounded-full text-xl shadow-2xl flex items-center gap-3 mx-auto hover:shadow-white/50 transition"
          >
            Join Us Today <ArrowRight className="w-7 h-7" />
          </motion.button>
        </motion.div>
      </section>

      {/* COPYRIGHT */}
      <div className="bg-gray-900 text-white py-10 text-center">
        <p className="text-lg font-medium">
          2025 © Copyright 
          <span className="text-cyan-400 font-bold mx-2">TECH-HUB</span>
        </p>
      </div>
    </div>
  );
}
