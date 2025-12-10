
// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { ChevronDown, ChevronUp, Star, ArrowRight, Sparkles } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// const faqs = [
//   { q: "Who should take our paid Course?", a: "Our paid courses are ideal for individuals who are serious about advancing their technological skills and careers..." },
//   { q: "Are these professional courses?", a: "Yes, our courses are professional certified courses..." },
//   { q: "Do you provide certificates upon course completion?", a: "Yes, upon successful completion..." },
//   { q: "How often are new courses added?", a: "We continuously update our curriculum..." },
//   { q: "How can I contact you for more information?", a: "You can reach us through our contact form..." }
// ];

// export default function PaidCourses() {
//   const [openFAQ, setOpenFAQ] = useState(null);
//   const navigate = useNavigate();

//   const courses = [
//     // { name: "Full Stack Development",         img: "/courses/fullstack.jpg",        route: "/paid-fullstack" },
//     // { name: "Cloud Computing Microsoft Azure",            img: "/courses/uiux.jpg",             route: "/paid-uiux" },
//     // { name: "Digital Forensic & Cyber Security",        img: "/courses/flutter.jpg",          route: "/paid-flutter" },
//     // { name: "Google UI/UX Design",          img: "/courses/digital.jpg",          route: "/paid-digital-marketing" }

//     { id: 1, title: "Full Stack Development", rating: 4.8, reviews: 1240, img: "/homeimages/pic1.jpg", route: "/fullstack" },
//   { id: 2, title: "Cloud Computing Microsoft Azure", rating: 4.7, reviews: 980, img: "/homeimages/pic2.jpg", route: "/cloud" },
//   { id: 3, title: "Digital Forensic & Cyber Security", rating: 4.9, reviews: 1150, img: "/homeimages/pic3.jpg", route: "/digital-forensic" },
//   { id: 4, title: "Google UI/UX Design", rating: 4.8, reviews: 1420, img: "/homeimages/pic4.jpg", route: "/uiux" },
//   ];

//   const handleViewContent = (route) => {
//     navigate(route);
//     window.scrollTo(0, 0);
//   };

//   const handleEnrollClick = () => {
//     navigate("/apply");
//     window.scrollTo(0, 0);
//   };

//   return (
//     <>
//       {/* HERO SECTION */}
//       <section className="relative overflow-hidden py-16 md:py-24 bg-linear-to-br pt-32 from-blue-700 via-blue-600 to-cyan-500 text-white">
//         <div className="absolute inset-0 bg-black/10"></div>
//         <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          
//           <motion.div initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
//             <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
//               Faisalabad's Largest<br />
//               <span className="text-yellow-300 drop-shadow-lg">Learning Platform</span>
//             </h1>

//             <div className="space-y-5 text-lg">
//               {[
//                 "Introducing You To More IT Opportunities.",
//                 "You can now have access to Develop Websites.",
//                 "Visit Our site and get Paid courses in minimum price.",
//                 "Take Advantage of the opportunity to excel in latest IT services and solutions."
//               ].map((text, i) => (
//                 <motion.p key={i} initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.2 }} className="flex items-center gap-4">
//                   <ArrowRight className="w-7 h-7 text-yellow-300 shrink-0" />
//                   <span>{text}</span>
//                 </motion.p>
//               ))}
//             </div>

//             <motion.button
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={handleEnrollClick}
//               className="bg-white text-blue-700 font-bold px-10 py-4 rounded-full text-lg shadow-2xl flex items-center gap-3 mx-auto md:mx-0 cursor-pointer"
//             >
//               <Sparkles className="w-6 h-6" />
//               Enroll Now - Limited Seats!
//             </motion.button>
//           </motion.div>

//           <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, type: "spring" }} className="hidden md:block">
//             <img src="/homeimages/paidcourses.png" alt="Paid Courses" className="rounded-3xl shadow-2xl border-8 border-white/20" />
//           </motion.div>
//         </div>
//       </section>

//       {/* COURSES GRID — FREE COURSES WALE EXACT BUTTONS */}
//       <section className="py-20 bg-linear-to-b from-gray-50 to-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-extrabold text-center text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500 mb-16">
//             Our <span className="text-blue-600">Paid Courses</span>
//           </motion.h2>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {courses.map((course, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 60 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: i * 0.15 }}
//                 whileHover={{ y: -15, scale: 1.05 }}
//                 className="group relative bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-200"
//               >
//                 <div className="h-56 overflow-hidden">
//                   <img src={course.img} alt={course.name} className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700" />
//                 </div>

//                 <div className="p-6">
//                   <div className="flex items-center justify-between mb-3">
//                     <div className="flex gap-1">
//                       {[...Array(5)].map((_, i) => (
//                         <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
//                       ))}
//                     </div>
//                     <span className="text-xs font-medium text-gray-500">990+ ratings</span>
//                   </div>

//                   <h3 className="text-xl font-bold text-gray-800 mb-4 line-clamp-2">{course.name}</h3>

//                   {/* YE WAHI FREE COURSES WALE BUTTONS — BILKUL SAME! */}
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
//                     <button
//                       onClick={() => handleViewContent(course.route)}
//                       className="bg-linear-to-r from-cyan-600 to-blue-700 text-white font-bold py-2.5 rounded-lg text-sm 
//                                  hover:shadow-lg hover:shadow-cyan-600/60 transform hover:scale-105 transition-all duration-300 
//                                  cursor-pointer active:scale-95 tracking-wide"
//                     >
//                       View Content
//                     </button>

//                     <button
//                       onClick={handleEnrollClick}
//                       className="bg-linear-to-r from-green-600 to-emerald-700 text-white font-bold py-2.5 rounded-lg text-sm 
//                                  hover:shadow-lg hover:shadow-green-600/60 transform hover:scale-105 transition-all duration-300 
//                                  cursor-pointer active:scale-95 tracking-wide"
//                     >
//                       Enroll Now
//                     </button>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FAQ SECTION */}
//       <section className="py-20 bg-linear-to-b from-white to-gray-50">
//         <div className="max-w-4xl mx-auto px-6">
//           <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-5xl md:text-6xl font-extrabold text-center text-gray-800 mb-16">
//             Frequently Asked <span className="text-blue-600">Questions</span>
//           </motion.h2>

//           <div className="space-y-5">
//             {faqs.map((faq, i) => (
//               <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
//                 <button onClick={() => setOpenFAQ(openFAQ === i ? null : i)} className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition group">
//                   <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600">{faq.q}</h3>
//                   {openFAQ === i ? <ChevronUp className="w-7 h-7" /> : <ChevronDown className="w-7 h-7" />}
//                 </button>
//                 <motion.div initial={false} animate={{ height: openFAQ === i ? "auto" : 0, opacity: openFAQ === i ? 1 : 0 }} transition={{ duration: 0.4 }}>
//                   <p className="px-8 pb-6 text-gray-600 leading-relaxed">{faq.a}</p>
//                 </motion.div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <div className="bg-gray-950 text-white py-10 text-center">
//         <p className="text-lg font-medium">
//           2025 © Copyright <span className="text-cyan-400 font-bold mx-2">TECH-HUB</span> |
//           Design By <a href="https://jakba.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 font-bold hover:underline">Jakba.com</a>
//         </p>
//       </div>
//     </>
//   );
// }



// src/pages/PaidCourse.jsx
// import React from "react";
// import { useGetCoursesQuery } from "../redux/slices/courseApiSlice";
// import { useNavigate } from "react-router-dom";

// const PaidCourse = () => {
//   const { data: courses, isLoading, isError } = useGetCoursesQuery();
//   const navigate = useNavigate();

//   const paidCourses = courses?.filter((course) => course.price.toLowerCase() !== "free");

//   if (isLoading) return <p className="text-center mt-10">Loading courses...</p>;
//   if (isError) return <p className="text-center mt-10 text-red-500">Failed to load courses.</p>;

//   return (
//     <div className="max-w-6xl mx-auto mt-10 p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//       {paidCourses?.length === 0 && <p className="col-span-full text-center text-gray-500">No paid courses available.</p>}
//       {paidCourses?.map((course) => (
//         <div key={course._id} className="bg-white rounded-lg shadow p-4 cursor-pointer hover:shadow-lg transition">
//           <img src={course.image} alt={course.title} className="w-full h-40 object-cover rounded mb-3" />
//           <h2 className="text-lg font-bold mb-1">{course.title}</h2>
//           <p className="text-gray-500 mb-2">Rating: {course.rating}</p>
//           <p className="text-red-600 font-semibold">{course.price}</p>
//           <button
//             onClick={() => navigate(`/courses/${course._id}`)}
//             className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
//           >
//             View Course
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default PaidCourse;





// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { ChevronDown, ChevronUp, Star, ArrowRight, Sparkles } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { useGetCoursesQuery } from '../redux/slices/courseApiSlice';

// const faqs = [
//   { q: "Who should take our paid Course?", a: "Our paid courses are ideal for individuals who are serious about advancing their technological skills and careers." },
//   { q: "Are these professional courses?", a: "Yes, our courses are professional certified courses." },
//   { q: "Do you provide certificates upon course completion?", a: "Yes, upon successful completion, you will receive certificates." },
//   { q: "How often are new courses added?", a: "We continuously update our curriculum to keep up with industry trends." },
//   { q: "How can I contact you for more information?", a: "You can reach us through our contact form." }
// ];

// export default function PaidCourses() {
//   const [openFAQ, setOpenFAQ] = useState(null);
//   const navigate = useNavigate();
//   const { data: courses, isLoading, isError } = useGetCoursesQuery();

//   // Filter only paid courses
//   const paidCourses = courses?.filter((course) => course.price.toLowerCase() !== "free");

//   // Navigate to user-side course content page
//   const handleViewContent = (e, courseId) => {
//     e.stopPropagation();
//     if (courseId) {
//       navigate(`/courses/content/${courseId}`);
//       window.scrollTo(0, 0);
//     }
//   };

//   const handleEnrollClick = () => {
//     navigate("/apply");
//     window.scrollTo(0, 0);
//   };

//   if (isLoading) return <p className="text-center mt-10 text-white">Loading courses...</p>;
//   if (isError) return <p className="text-center mt-10 text-red-500">Failed to load courses.</p>;

//   return (
//     <>
//       {/* HERO SECTION */}
//       <section className="relative overflow-hidden py-16 md:py-24 bg-linear-to-br pt-32 from-blue-700 via-blue-600 to-cyan-500 text-white">
//         <div className="absolute inset-0 bg-black/10"></div>
//         <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
//           <motion.div initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
//             <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
//               Faisalabad's Largest<br />
//               <span className="text-yellow-300 drop-shadow-lg">Learning Platform</span>
//             </h1>
//             <div className="space-y-5 text-lg">
//               {[
//                 "Introducing You To More IT Opportunities.",
//                 "You can now have access to Develop Websites.",
//                 "Visit Our site and get Paid courses in minimum price.",
//                 "Take Advantage of the opportunity to excel in latest IT services and solutions."
//               ].map((text, i) => (
//                 <motion.p key={i} initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.2 }} className="flex items-center gap-4">
//                   <ArrowRight className="w-7 h-7 text-yellow-300 shrink-0" />
//                   <span>{text}</span>
//                 </motion.p>
//               ))}
//             </div>
//             <motion.button
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={handleEnrollClick}
//               className="bg-white text-blue-700 font-bold px-10 py-4 rounded-full text-lg shadow-2xl flex items-center gap-3 mx-auto md:mx-0 cursor-pointer"
//             >
//               <Sparkles className="w-6 h-6" />
//               Enroll Now - Limited Seats!
//             </motion.button>
//           </motion.div>

//           <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, type: "spring" }} className="hidden md:block">
//             <img src="/homeimages/paidcourses.png" alt="Paid Courses" className="rounded-3xl shadow-2xl border-8 border-white/20" />
//           </motion.div>
//         </div>
//       </section>

//       {/* COURSES GRID */}
//       <section className="py-20 bg-linear-to-b from-gray-50 to-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-extrabold text-center text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500 mb-16">
//             Our <span className="text-blue-600">Paid Courses</span>
//           </motion.h2>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {paidCourses?.length === 0 && (
//               <p className="col-span-full text-center text-gray-500 text-lg">No paid courses available.</p>
//             )}

//             {paidCourses?.map((course, i) => (
//               <motion.div
//                 key={course._id}
//                 initial={{ opacity: 0, y: 60 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: i * 0.15 }}
//                 whileHover={{ y: -15, scale: 1.05 }}
//                 className="group relative bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-200"
//               >
//                 <div className="h-56 w-96  overflow-hidden">
//                   <img src={course.image} alt={course.title} className="w-full h-full object-cover object-center group-hover:scale-125 transition-transform duration-700" />
//                 </div>

//                 <div className="p-6">
//                   <div className="flex items-center justify-between mb-3">
//                     <div className="flex gap-1">
//                       {[...Array(5)].map((_, i) => (
//                         <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
//                       ))}
//                     </div>
//                     <span className="text-xs font-medium text-gray-500">{course.rating || 4.5}+ ratings</span>
//                   </div>

//                   <h3 className="text-xl font-bold text-gray-800 mb-4 line-clamp-2">{course.title}</h3>
//  <h3 className="text-xl font-bold text-gray-800 mb-4 line-clamp-2">{course.price}</h3>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
//                     <button
//                        onClick={(e) => handleViewContent(e, course._id)}
//                       className="bg-linear-to-r from-cyan-600 to-blue-700 text-white font-bold py-2.5 rounded-lg text-sm 
//                                  hover:shadow-lg hover:shadow-cyan-600/60 transform hover:scale-105 transition-all duration-300 
//                                  cursor-pointer active:scale-95 tracking-wide"
//                     >
//                       View Content
//                     </button>

//                     <button
//                       onClick={handleEnrollClick}
//                       className="bg-linear-to-r from-green-600 to-emerald-700 text-white font-bold py-2.5 rounded-lg text-sm 
//                                  hover:shadow-lg hover:shadow-green-600/60 transform hover:scale-105 transition-all duration-300 
//                                  cursor-pointer active:scale-95 tracking-wide"
//                     >
//                       Enroll Now
//                     </button>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FAQ SECTION */}
//       <section className="py-20 bg-linear-to-b from-white to-gray-50">
//         <div className="max-w-4xl mx-auto px-6">
//           <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-5xl md:text-6xl font-extrabold text-center text-gray-800 mb-16">
//             Frequently Asked <span className="text-blue-600">Questions</span>
//           </motion.h2>

//           <div className="space-y-5">
//             {faqs.map((faq, i) => (
//               <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
//                 <button onClick={() => setOpenFAQ(openFAQ === i ? null : i)} className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition group">
//                   <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600">{faq.q}</h3>
//                   {openFAQ === i ? <ChevronUp className="w-7 h-7" /> : <ChevronDown className="w-7 h-7" />}
//                 </button>
//                 <motion.div initial={false} animate={{ height: openFAQ === i ? "auto" : 0, opacity: openFAQ === i ? 1 : 0 }} transition={{ duration: 0.4 }}>
//                   <p className="px-8 pb-6 text-gray-600 leading-relaxed">{faq.a}</p>
//                 </motion.div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <div className="bg-gray-950 text-white py-10 text-center">
//         <p className="text-lg font-medium">
//           2025 © Copyright <span className="text-cyan-400 font-bold mx-2">TECH-HUB</span> |
//           Design By <a href="https://jakba.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 font-bold hover:underline">Jakba.com</a>
//         </p>
//       </div>
//     </>
//   );
// }





import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Star, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useGetCoursesQuery } from '../redux/slices/courseApiSlice';

const faqs = [
  { q: "Who should take our paid Course?", a: "Our paid courses are ideal for individuals who are serious about advancing their technological skills and careers." },
  { q: "Are these professional courses?", a: "Yes, our courses are professional certified courses." },
  { q: "Do you provide certificates upon course completion?", a: "Yes, upon successful completion, you will receive certificates." },
  { q: "How often are new courses added?", a: "We continuously update our curriculum to keep up with industry trends." },
  { q: "How can I contact you for more information?", a: "You can reach us through our contact form." }
];

export default function PaidCourses() {
  const [openFAQ, setOpenFAQ] = useState(null);
  const navigate = useNavigate();
  const { data: courses, isLoading, isError } = useGetCoursesQuery();

  // Filter only paid courses
  const paidCourses = courses?.filter((course) => course.price.toLowerCase() !== "free");

  // Navigate to user-side course content page
  const handleViewContent = (e, courseId) => {
    e.stopPropagation();
    if (courseId) {
      navigate(`/courses/content/${courseId}`);
      window.scrollTo(0, 0);
    }
  };

  const handleEnrollClick = () => {
    navigate("/apply");
    window.scrollTo(0, 0);
  };

  if (isLoading) return <p className="text-center mt-10 text-white">Loading courses...</p>;
  if (isError) return <p className="text-center mt-10 text-red-500">Failed to load courses.</p>;

  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-linear-to-br pt-32 from-blue-700 via-blue-600 to-cyan-500 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Faisalabad's Largest<br />
              <span className="text-yellow-300 drop-shadow-lg">Learning Platform</span>
            </h1>
            <div className="space-y-5 text-lg">
              {[
                "Introducing You To More IT Opportunities.",
                "You can now have access to Develop Websites.",
                "Visit Our site and get Paid courses in minimum price.",
                "Take Advantage of the opportunity to excel in latest IT services and solutions."
              ].map((text, i) => (
                <motion.p key={i} initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.2 }} className="flex items-center gap-4">
                  <ArrowRight className="w-7 h-7 text-yellow-300 shrink-0" />
                  <span>{text}</span>
                </motion.p>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleEnrollClick}
              className="bg-white text-blue-700 font-bold px-10 py-4 rounded-full text-lg shadow-2xl flex items-center gap-3 mx-auto md:mx-0 cursor-pointer"
            >
              <Sparkles className="w-6 h-6" />
              Enroll Now - Limited Seats!
            </motion.button>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, type: "spring" }} className="hidden md:block">
            <img src="/homeimages/paidcourses.png" alt="Paid Courses" className="rounded-3xl shadow-2xl border-8 border-white/20" />
          </motion.div>
        </div>
      </section>

      {/* COURSES GRID */}
      <section className="py-20 bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-extrabold text-center text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500 mb-16">
            Our <span className="text-blue-600">Paid Courses</span>
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {paidCourses?.length === 0 && (
              <p className="col-span-full text-center text-gray-500 text-lg">No paid courses available.</p>
            )}

            {paidCourses?.map((course, i) => (
              <motion.div
                key={course._id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -10, scale: 1.03 }}
                className="group relative w-full max-w-full bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-200"
              >
                {/* IMAGE */}
                <div className="h-56 w-full overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover object-center sm:group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-gray-500">{course.rating || 4.5}+ ratings</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{course.title}</h3>
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">{course.price}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                    <button
                      onClick={(e) => handleViewContent(e, course._id)}
                      className="bg-linear-to-r from-cyan-600 to-blue-700 text-white font-bold py-2 rounded-lg text-sm hover:shadow-lg hover:shadow-cyan-600/60 transform hover:scale-105 transition-all duration-300 cursor-pointer active:scale-95 w-full sm:w-auto"
                    >
                      View Content
                    </button>

                    <button
                      onClick={handleEnrollClick}
                      className="bg-linear-to-r from-green-600 to-emerald-700 text-white font-bold py-2 rounded-lg text-sm hover:shadow-lg hover:shadow-green-600/60 transform hover:scale-105 transition-all duration-300 cursor-pointer active:scale-95 w-full sm:w-auto"
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-linear-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-5xl md:text-6xl font-extrabold text-center text-gray-800 mb-16">
            Frequently Asked <span className="text-blue-600">Questions</span>
          </motion.h2>

          <div className="space-y-5">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                <button onClick={() => setOpenFAQ(openFAQ === i ? null : i)} className="w-full px-6 sm:px-8 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition group">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600">{faq.q}</h3>
                  {openFAQ === i ? <ChevronUp className="w-7 h-7" /> : <ChevronDown className="w-7 h-7" />}
                </button>
                <motion.div initial={false} animate={{ height: openFAQ === i ? "auto" : 0, opacity: openFAQ === i ? 1 : 0 }} transition={{ duration: 0.4 }}>
                  <p className="px-6 sm:px-8 pb-4 sm:pb-6 text-gray-600 leading-relaxed">{faq.a}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="bg-gray-950 text-white py-10 text-center">
        <p className="text-lg font-medium">
          2025 © Copyright <span className="text-cyan-400 font-bold mx-2">TECH-HUB</span> 
        </p>
      </div>
    </div>
  );
}
