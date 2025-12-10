
// src/pages/FreeCourse.jsx
// import React from 'react';
// import { motion } from 'framer-motion';
// import { Star } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// const courses = [
//   { id: 1, title: "Full Stack Development", rating: 4.8, reviews: 1240, img: "/homeimages/pic1.jpg", route: "/fullstack" },
//   { id: 2, title: "Cloud Computing Microsoft Azure", rating: 4.7, reviews: 980, img: "/homeimages/pic2.jpg", route: "/cloud" },
//   { id: 3, title: "Digital Forensic & Cyber Security", rating: 4.9, reviews: 1150, img: "/homeimages/pic3.jpg", route: "/digital-forensic" },
//   { id: 4, title: "Google UI/UX Design", rating: 4.8, reviews: 1420, img: "/homeimages/pic4.jpg", route: "/uiux" },
//   { id: 5, title: "Cyber Security (CEH,CHFI)", rating: 5.0, reviews: 2100, img: "/homeimages/pic8.jpg", route: "/cyber-security" },
//   { id: 6, title: "React Native", rating: 4.6, reviews: 890, img: "/homeimages/pic5.jpg", route: "/react-native" },
//   { id: 7, title: "Cloud Computing & AWS", rating: 4.9, reviews: 2150, img: "/homeimages/aws.jpg", route: "/aws-cloud" },
//   { id: 8, title: "JavaScript Fullstack (MERN/MEARN)", rating: 5.0, reviews: 3200, img: "/homeimages/mern.jpg", route: "/mern-stack" },
// ];

// export default function FreeCourse() {
//   const navigate = useNavigate();

//   const handleViewContent = (e, route) => {
//     e.stopPropagation();
//     if (route) {
//       navigate(route);
//       window.scrollTo(0, 0);
//     }
//   };

//   // YE WALA FUNCTION CHANGE KIYA — AB APPLY FORM KHULEGA!
//   const handleEnrollNow = (e) => {
//     e.stopPropagation();
//     navigate("/apply");           // Direct Apply Form Page
//     window.scrollTo(0, 0);
//   };

//   return (
//     <div className="min-h-screen bg-black pt-28 pb-20 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto text-center">

//         {/* Main Heading */}
//         <motion.h1
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.9 }}
//           className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
//         >
//           100% <span className="text-cyan-400 drop-shadow-2xl">FREE</span> Hi-Tech Courses
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ delay: 0.5 }}
//           className="text-lg sm:text-xl md:text-2xl text-gray-400 font-medium mb-16 max-w-4xl mx-auto"
//         >
//           Government Sponsored • NAVTTC Approved • Limited Seats • 100% Job Placement
//         </motion.p>

//         {/* Animated FREE COURSES Badge */}
//         <motion.div
//           animate={{
//             y: [0, -15, 0],
//             rotate: [0, 2, -2, 0],
//             scale: [1, 1.05, 1],
//           }}
//           transition={{
//             duration: 6,
//             repeat: Infinity,
//             ease: "easeInOut"
//           }}
//           className="inline-block mb-20"
//         >
//           <div className="px-8 py-3 bg-linear-to-r from-cyan-500 to-blue-700 text-white text-4xl sm:text-5xl md:text-6xl font-extrabold rounded-full shadow-2xl shadow-cyan-600/70 border-6 border-cyan-300 relative overflow-hidden">
//             <span className="relative z-10">FREE COURSES</span>
//             <div className="absolute inset-0 bg-white opacity-20 animate-ping rounded-full"></div>
//           </div>
//         </motion.div>

//         {/* Courses Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//           {courses.map((course, index) => (
//             <motion.div
//               key={course.id}
//               initial={{ opacity: 0, y: 100 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.12, duration: 0.7 }}
//               whileHover={{ y: -20, scale: 1.06 }}
//               onClick={(e) => handleViewContent(e, course.route)}
//               className="group relative bg-gray-900/95 backdrop-blur-xl rounded-3xl overflow-hidden border border-cyan-800/40 hover:border-cyan-500 cursor-pointer shadow-2xl hover:shadow-cyan-600/50 transition-all duration-500"
//             >
//               <div className="relative h-64 overflow-hidden">
//                 <img
//                   src={course.img}
//                   alt={course.title}
//                   className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-800"
//                 />
//                 <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/50 to-transparent"></div>

//                 <div className="absolute top-4 right-4 bg-black/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-cyan-500">
//                   <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
//                   <span className="text-white font-bold text-lg">{course.rating}</span>
//                 </div>
//               </div>

//               <div className="p-6">
//                 <h3 className="text-xl font-extrabold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 mb-2">
//                   {course.title}
//                 </h3>
//                 <p className="text-gray-500 text-sm mb-6">{course.reviews}+ Students Enrolled</p>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   <button
//                     onClick={(e) => handleViewContent(e, course.route)}
//                     className="bg-linear-to-r from-cyan-600 to-blue-700 text-white font-bold py-2.5 rounded-lg text-sm 
//                                hover:shadow-lg hover:shadow-cyan-600/60 transform hover:scale-105 transition-all duration-300
//                                cursor-pointer active:scale-95"
//                   >
//                     View Content
//                   </button>

//                   <button
//                     onClick={handleEnrollNow}
//                     className="bg-linear-to-r from-green-600 to-emerald-700 text-white font-bold py-2.5 rounded-lg text-sm 
//                                hover:shadow-lg hover:shadow-green-600/60 transform hover:scale-105 transition-all duration-300
//                                cursor-pointer active:scale-95"
//                   >
//                     Enroll Now
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }






// src/pages/FreeCourse.jsx
// import React from "react";
// import { useGetCoursesQuery } from "../redux/slices/courseApiSlice";
// import { useNavigate } from "react-router-dom";

// const FreeCourse = () => {
//   const { data: courses, isLoading, isError } = useGetCoursesQuery();
//   const navigate = useNavigate();

//   const freeCourses = courses?.filter((course) => course.price.toLowerCase() === "free");

//   if (isLoading) return <p className="text-center mt-10">Loading courses...</p>;
//   if (isError) return <p className="text-center mt-10 text-red-500">Failed to load courses.</p>;

//   return (
//     <div className="max-w-6xl mx-auto mt-10 p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//       {freeCourses?.length === 0 && <p className="col-span-full text-center text-gray-500">No free courses available.</p>}
//       {freeCourses?.map((course) => (
//         <div key={course._id} className="bg-white rounded-lg shadow p-4 cursor-pointer hover:shadow-lg transition">
//           <img src={course.image} alt={course.title} className="w-full h-40 object-cover rounded mb-3" />
//           <h2 className="text-lg font-bold mb-1">{course.title}</h2>
//           <p className="text-gray-500 mb-2">Rating: {course.rating}</p>
//           <p className="text-green-600 font-semibold">{course.price}</p>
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

// export default FreeCourse;






// import React from 'react';
// import { motion } from 'framer-motion';
// import { Star } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { useGetCoursesQuery } from '../redux/slices/courseApiSlice';

// const FreeCourse = () => {
//   const { data: courses, isLoading, isError } = useGetCoursesQuery();
//   const navigate = useNavigate();

//   // Filter only free courses
//   const freeCourses = courses?.filter(
//     (course) => course.price.toLowerCase() === 'free'
//   );

//   const handleViewContent = (e, route) => {
//     e.stopPropagation();
//     if (route) {
//       navigate(route);
//       window.scrollTo(0, 0);
//     }
//   };

//   const handleEnrollNow = (e) => {
//     e.stopPropagation();
//     navigate('/apply'); // Direct Apply Form Page
//     window.scrollTo(0, 0);
//   };

//   if (isLoading)
//     return <p className="text-center mt-10 text-white">Loading courses...</p>;
//   if (isError)
//     return <p className="text-center mt-10 text-red-500">Failed to load courses.</p>;

//   return (
//     <div className="min-h-screen bg-black pt-28 pb-20 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto text-center">
//         {/* Main Heading */}
//         <motion.h1
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.9 }}
//           className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
//         >
//           100% <span className="text-cyan-400 drop-shadow-2xl">FREE</span> Hi-Tech Courses
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ delay: 0.5 }}
//           className="text-lg sm:text-xl md:text-2xl text-gray-400 font-medium mb-16 max-w-4xl mx-auto"
//         >
//           Government Sponsored • NAVTTC Approved • Limited Seats • 100% Job Placement
//         </motion.p>

//         {/* Animated FREE COURSES Badge */}
//         <motion.div
//           animate={{
//             y: [0, -15, 0],
//             rotate: [0, 2, -2, 0],
//             scale: [1, 1.05, 1],
//           }}
//           transition={{
//             duration: 6,
//             repeat: Infinity,
//             ease: 'easeInOut',
//           }}
//           className="inline-block mb-20"
//         >
//           <div className="px-8 py-3 bg-linear-to-r from-cyan-500 to-blue-700 text-white text-4xl sm:text-5xl md:text-6xl font-extrabold rounded-full shadow-2xl shadow-cyan-600/70 border-6 border-cyan-300 relative overflow-hidden">
//             <span className="relative z-10">FREE COURSES</span>
//             <div className="absolute inset-0 bg-white opacity-20 animate-ping rounded-full"></div>
//           </div>
//         </motion.div>

//         {/* Courses Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//           {freeCourses?.length === 0 && (
//             <p className="col-span-full text-center text-gray-400 text-lg">No free courses available.</p>
//           )}

//           {freeCourses?.map((course, index) => (
//             <motion.div
//               key={course._id}
//               initial={{ opacity: 0, y: 100 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.12, duration: 0.7 }}
//               whileHover={{ y: -20, scale: 1.06 }}
//               onClick={(e) => handleViewContent(e, course.route)}
//               className="group relative bg-gray-900/95 backdrop-blur-xl rounded-3xl overflow-hidden border border-cyan-800/40 hover:border-cyan-500 cursor-pointer shadow-2xl hover:shadow-cyan-600/50 transition-all duration-500"
//             >
//               <div className="relative h-64 overflow-hidden">
//                 <img
//                   src={course.image}
//                   alt={course.title}
//                   className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-800"
//                 />
//                 <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/50 to-transparent"></div>

//                 <div className="absolute top-4 right-4 bg-black/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-cyan-500">
//                   <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
//                   <span className="text-white font-bold text-lg">{course.rating}</span>
//                 </div>
//               </div>

//               <div className="p-6">
//                 <h3 className="text-xl font-extrabold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 mb-2">
//                   {course.title}
//                 </h3>
//                 <p className="text-gray-500 text-sm mb-6">{course.reviews}+ Students Enrolled</p>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   <button
//                     onClick={(e) => handleViewContent(e, course.route)}
//                     className="bg-linear-to-r from-cyan-600 to-blue-700 text-white font-bold py-2.5 rounded-lg text-sm 
//                                hover:shadow-lg hover:shadow-cyan-600/60 transform hover:scale-105 transition-all duration-300
//                                cursor-pointer active:scale-95"
//                   >
//                     View Content
//                   </button>

//                   <button
//                     onClick={handleEnrollNow}
//                     className="bg-linear-to-r from-green-600 to-emerald-700 text-white font-bold py-2.5 rounded-lg text-sm 
//                                hover:shadow-lg hover:shadow-green-600/60 transform hover:scale-105 transition-all duration-300
//                                cursor-pointer active:scale-95"
//                   >
//                     Enroll Now
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FreeCourse;






// src/pages/FreeCourse.jsx
// src/pages/BlogList.jsx
// src/pages/BlogList.jsx

// src/pages/FreeCourse.jsx
// import React from 'react';
// import { motion } from 'framer-motion';
// import { Star } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { useGetCoursesQuery } from '../redux/slices/courseApiSlice';

// const FreeCourse = () => {
//   const { data: courses, isLoading, isError } = useGetCoursesQuery();
//   const navigate = useNavigate();

//   // Filter only free courses
//   const freeCourses = courses?.filter(
//     (course) => course.price.toLowerCase() === 'free'
//   );

//   // Navigate to user-side course content page
//   const handleViewContent = (e, courseId) => {
//     e.stopPropagation();
//     if (courseId) {
//       navigate(`/courses/content/${courseId}`);
//       window.scrollTo(0, 0);
//     }
//   };

//   const handleEnrollNow = (e) => {
//     e.stopPropagation();
//     navigate('/apply'); // Direct Apply Form Page
//     window.scrollTo(0, 0);
//   };

//   if (isLoading)
//     return <p className="text-center mt-10 text-white">Loading courses...</p>;
//   if (isError)
//     return <p className="text-center mt-10 text-red-500">Failed to load courses.</p>;

//   return (
//     <div className="min-h-screen bg-black pt-28 pb-20 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto text-center">
//         {/* Main Heading */}
//         <motion.h1
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.9 }}
//           className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
//         >
//           100% <span className="text-cyan-400 drop-shadow-2xl">FREE</span> Hi-Tech Courses
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ delay: 0.5 }}
//           className="text-lg sm:text-xl md:text-2xl text-gray-400 font-medium mb-16 max-w-4xl mx-auto"
//         >
//           Government Sponsored • NAVTTC Approved • Limited Seats • 100% Job Placement
//         </motion.p>

//         {/* Animated FREE COURSES Badge */}
//         <motion.div
//           animate={{
//             y: [0, -15, 0],
//             rotate: [0, 2, -2, 0],
//             scale: [1, 1.05, 1],
//           }}
//           transition={{
//             duration: 6,
//             repeat: Infinity,
//             ease: 'easeInOut',
//           }}
//           className="inline-block mb-20"
//         >
//           <div className="px-8 py-3 bg-linear-to-r from-cyan-500 to-blue-700 text-white text-4xl sm:text-5xl md:text-6xl font-extrabold rounded-full shadow-2xl shadow-cyan-600/70 border-6 border-cyan-300 relative overflow-hidden">
//             <span className="relative z-10">FREE COURSES</span>
//             <div className="absolute inset-0 bg-white opacity-20 animate-ping rounded-full"></div>
//           </div>
//         </motion.div>

//         {/* Courses Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//           {freeCourses?.length === 0 && (
//             <p className="col-span-full text-center text-gray-400 text-lg">
//               No free courses available.
//             </p>
//           )}

//           {freeCourses?.map((course, index) => (
//             <motion.div
//               key={course._id}
//               initial={{ opacity: 0, y: 100 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.12, duration: 0.7 }}
//               whileHover={{ y: -20, scale: 1.06 }}
//               onClick={(e) => handleViewContent(e, course._id)}
//               className="group relative bg-gray-900/95 backdrop-blur-xl rounded-3xl overflow-hidden border border-cyan-800/40 hover:border-cyan-500 cursor-pointer shadow-2xl hover:shadow-cyan-600/50 transition-all duration-500"
//             >
//               {/* Image Box */}
//               <div className="relative h-64  overflow-hidden">
//                 <img
//                   src={course.image}
//                   alt={course.title}
//                   className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-800"
//                 />
//                 <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/50 to-transparent"></div>
//                 <div className="absolute top-4 right-4 bg-black/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-cyan-500">
//                   <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
//                   <span className="text-white font-bold text-lg">{course.rating}</span>
//                 </div>
//               </div>

//               {/* Content */}
//               <div className="p-6">
//                 <h3 className="text-xl font-extrabold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 mb-2">
//                   {course.title}
//                 </h3>
//                 <p className="text-gray-500 text-sm mb-6">{course.reviews}+ Students Enrolled</p>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   <button
//                     onClick={(e) => handleViewContent(e, course._id)}
//                     className="bg-linear-to-r from-cyan-600 to-blue-700 text-white font-bold py-2.5 rounded-lg text-sm hover:shadow-lg hover:shadow-cyan-600/60 transform hover:scale-105 transition-all duration-300 cursor-pointer active:scale-95"
//                   >
//                     View Content
//                   </button>
//                   <button
//                     onClick={handleEnrollNow}
//                     className="bg-linear-to-r from-green-600 to-emerald-700 text-white font-bold py-2.5 rounded-lg text-sm hover:shadow-lg hover:shadow-green-600/60 transform hover:scale-105 transition-all duration-300 cursor-pointer active:scale-95"
//                   >
//                     Enroll Now
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FreeCourse;







import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useGetCoursesQuery } from '../redux/slices/courseApiSlice';

const FreeCourse = () => {
  const { data: courses, isLoading, isError } = useGetCoursesQuery();
  const navigate = useNavigate();

  // Filter only free courses
  const freeCourses = courses?.filter(
    (course) => course.price.toLowerCase() === 'free'
  );

  // Navigate to user-side course content page
  const handleViewContent = (e, courseId) => {
    e.stopPropagation();
    if (courseId) {
      navigate(`/courses/content/${courseId}`);
      window.scrollTo(0, 0);
    }
  };

  const handleEnrollNow = (e) => {
    e.stopPropagation();
    navigate('/apply'); // Direct Apply Form Page
    window.scrollTo(0, 0);
  };

  if (isLoading)
    return <p className="text-center mt-10 text-white">Loading courses...</p>;
  if (isError)
    return <p className="text-center mt-10 text-red-500">Failed to load courses.</p>;

  return (
    <div className="min-h-screen bg-black pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto text-center">
        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
        >
          100% <span className="text-cyan-400 drop-shadow-2xl">FREE</span> Hi-Tech Courses
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg sm:text-xl md:text-2xl text-gray-400 font-medium mb-16 max-w-4xl mx-auto"
        >
          Government Sponsored • NAVTTC Approved • Limited Seats • 100% Job Placement
        </motion.p>

        {/* Animated FREE COURSES Badge */}
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, 2, -2, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="inline-block mb-20"
        >
          <div className="px-6 sm:px-8 py-2 sm:py-3 bg-linear-to-r from-cyan-500 to-blue-700 text-white text-3xl sm:text-5xl md:text-6xl font-extrabold rounded-full shadow-2xl shadow-cyan-600/70 border-4 sm:border-6 border-cyan-300 relative overflow-hidden">
            <span className="relative z-10">FREE COURSES</span>
            <div className="absolute inset-0 bg-white opacity-20 animate-ping rounded-full"></div>
          </div>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 px-2 sm:px-0">
          {freeCourses?.length === 0 && (
            <p className="col-span-full text-center text-gray-400 text-lg">
              No free courses available.
            </p>
          )}

          {freeCourses?.map((course, index) => (
            <motion.div
              key={course._id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12, duration: 0.7 }}
              whileHover={{ y: 0, scale: 1.03 }}
              onClick={(e) => handleViewContent(e, course._id)}
              className="group relative w-full max-w-full bg-gray-900/95 backdrop-blur-xl rounded-3xl overflow-hidden border border-cyan-800/40 hover:border-cyan-500 cursor-pointer shadow-2xl hover:shadow-cyan-600/50 transition-all duration-500"
            >
              {/* Image Box */}
              <div className="relative h-64 sm:h-56 xs:h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover sm:group-hover:scale-110 transition-transform duration-800"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-black/90 backdrop-blur-md px-3 py-1 sm:px-4 sm:py-2 rounded-full flex items-center gap-2 border border-cyan-500">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-bold text-sm sm:text-lg">{course.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 xs:p-3">
                <h3 className="text-lg sm:text-xl xs:text-base font-extrabold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-500 text-sm mb-4 sm:mb-6">{course.reviews}5000+ Students Enrolled</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  <button
                    onClick={(e) => handleViewContent(e, course._id)}
                    className="bg-linear-to-r from-cyan-600 to-blue-700 text-white font-bold py-2 sm:py-2.5 rounded-lg text-sm hover:shadow-lg hover:shadow-cyan-600/60 transform hover:scale-105 transition-all duration-300 cursor-pointer active:scale-95 w-full sm:w-auto"
                  >
                    View Content
                  </button>
                  <button
                    onClick={handleEnrollNow}
                    className="bg-linear-to-r from-green-600 to-emerald-700 text-white font-bold py-2 sm:py-2.5 rounded-lg text-sm hover:shadow-lg hover:shadow-green-600/60 transform hover:scale-105 transition-all duration-300 cursor-pointer active:scale-95 w-full sm:w-auto"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FreeCourse;

