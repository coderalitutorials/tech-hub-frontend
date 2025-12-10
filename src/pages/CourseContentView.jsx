// // src/pages/CourseContentView.jsx
// import React from "react";
// import { useParams } from "react-router-dom";
// import { motion } from "framer-motion";
// import { User, Clock, PlayCircle, ExternalLink } from "lucide-react";
// import { useGetCourseContentQuery } from "../redux/slices/courseContentApi";

// const CourseContentView = () => {
//   const { courseId } = useParams();
//   const { data: contentData, isLoading } = useGetCourseContentQuery(courseId);

//   if (isLoading) return <p className="mt-16 text-center">Loading course content...</p>;
//   if (!contentData) return <p className="mt-16 text-center">No content available for this course.</p>;

//   const { title: courseTitle, duration, weeks, referenceLinks } = contentData;

//   return (
//     <>
//       {/* TOP BLUE HEADING */}
//       <motion.section
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="bg-linear-to-r from-blue-700 to-cyan-600 text-white py-20 text-center"
//       >
//         <h1 className="text-5xl md:text-5xl font-extrabold">{courseTitle.toUpperCase()} OUTLINE</h1>
//       </motion.section>

//       {/* COURSE INFO */}
//       <section className="py-12 bg-gray-100">
//         <div className="max-w-6xl mx-auto px-6 text-center">
//           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
//             <h2 className="text-4xl font-bold text-gray-800 mb-4">Course Content / Lesson Plan</h2>
//             <p className="text-2xl text-blue-700 font-semibold">Course Title: {courseTitle}</p>
//             <p className="text-xl text-gray-700 mt-2 flex items-center justify-center gap-3">
//               <Clock className="w-6 h-6" /> Duration: <span className="font-bold text-blue-700">{duration}</span>
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* TRAINER BOX */}
//       <section className="py-12 bg-white">
//         <div className="max-w-4xl mx-auto px-6 text-center">
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="inline-flex items-center gap-6 bg-linear-to-r from-blue-600 to-cyan-600 text-white p-8 rounded-3xl shadow-2xl"
//           >
//             <User className="w-16 h-16" />
//             <div>
//               <h3 className="text-2xl font-bold">Trainer Name</h3>
//               <p className="text-3xl font-extrabold mt-2">{contentData.trainerName}</p>
//               <p className="text-lg opacity-90">{contentData.trainerDetails}</p>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* SYLLABUS - WEEKS & DAYS */}
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-6 space-y-12">
//           {weeks.map((week, index) => (
//             <motion.div
//               key={week._id || index}
//               initial={{ opacity: 0, x: -100 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-blue-100 hover:border-blue-400 transition-all"
//             >
//               <div className="bg-linear-to-r from-blue-600 to-cyan-600 text-white p-6">
//                 <h3 className="text-3xl font-extrabold">{week.weekTitle}</h3>
//               </div>
//               <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {week.days.map((day, i) => (
//                   <div key={day._id || i} className="flex gap-4 bg-gray-50 p-5 rounded-2xl border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition">
//                     <span className="font-bold text-blue-700 text-lg whitespace-nowrap">{day.dayNumber}. {day.title}</span>
//                     <p className="text-gray-800 leading-relaxed">{day.description}</p>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* REFERENCE LINKS */}
//       {referenceLinks && referenceLinks.length > 0 && (
//         <section className="py-16 bg-white">
//           <div className="max-w-5xl mx-auto px-6">
//             <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800">Reference Links</h2>
//             <div className="grid md:grid-cols-3 gap-8">
//               {referenceLinks.map((link, i) => (
//                 <motion.a
//                   key={i}
//                   href={link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={{ scale: 1.08 }}
//                   className="bg-linear-to-r from-blue-600 to-cyan-600 text-white p-8 rounded-3xl shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition"
//                 >
//                   <PlayCircle className="w-16 h-16 mb-4" />
//                   <span className="font-bold text-lg">Watch Video {i + 1}</span>
//                   <ExternalLink className="w-6 h-6 mt-4" />
//                 </motion.a>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* COPYRIGHT */}
//       <footer className="bg-gray-900 text-white py-12 text-center">
//         <p className="text-2xl font-bold">
//           2025 © Copyright <span className="text-cyan-400">TECH-HUB</span>
//           <br />
//           And Design By <a href="https://jakba.com" className="text-cyan-400 font-bold hover:underline">Jakba.com</a>
//         </p>
//       </footer>
//     </>
//   );
// };

// export default CourseContentView;










// import React from "react";
// import { useParams } from "react-router-dom";
// import { motion } from "framer-motion";
// import { User, Clock, PlayCircle, ExternalLink } from "lucide-react";
// import { useGetCourseContentQuery } from "../redux/slices/courseContentApi";

// const CourseContentView = () => {
//   const { courseId } = useParams();
//   const { data: contentData, isLoading } = useGetCourseContentQuery(courseId);

//   if (isLoading) return <p className="mt-16 text-center">Loading course content...</p>;
//   if (!contentData) return <p className="mt-16 text-center">No content available for this course.</p>;

//   const {
//     courseTitle,
//     duration,
//     weeks = [],
//     referenceLinks = [],
//     trainerName = "",
//     trainerDetails = "",
//   } = contentData;

//   return (
//     <>
//       {/* TOP BLUE HEADING */}
//       <motion.section
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="bg-linear-to-r  from-blue-700 to-cyan-600 text-white py-20 text-center"
//       >
//         <h1 className="text-5xl py-14 md:text-5xl font-extrabold">{courseTitle?.toUpperCase()} OUTLINE</h1>
//       </motion.section>

//       {/* COURSE INFO */}
//       <section className="py-12 bg-gray-100">
//         <div className="max-w-6xl mx-auto px-6 text-center">
//           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
//             <h2 className="text-4xl font-bold text-gray-800 mb-4">Course Content / Lesson Plan</h2>
//             <p className="text-2xl text-blue-700 font-semibold">Course Title: {courseTitle}</p>
//             {duration && (
//               <p className="text-xl text-gray-700 mt-2 flex items-center justify-center gap-3">
//                 <Clock className="w-6 h-6" /> Duration: <span className="font-bold text-blue-700">{duration}</span>
//               </p>
//             )}
//           </motion.div>
//         </div>
//       </section>

//       {/* TRAINER BOX */}
//       <section className="py-12 bg-white">
//         <div className="max-w-4xl mx-auto px-6 text-center">
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="inline-flex items-center gap-6 bg-linear-to-r from-blue-600 to-cyan-600 text-white p-8 rounded-3xl shadow-2xl"
//           >
//             <User className="w-16 h-16" />
//             <div>
//               <h3 className="text-2xl font-bold">Trainer Name</h3>
//               <p className="text-3xl font-extrabold mt-2">{trainerName || "N/A"}</p>
          
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* SYLLABUS - WEEKS & DAYS */}
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-7xl mx-auto px-6 space-y-12">
//           {weeks.map((week, index) => (
//             <motion.div
//               key={week._id || index}
//               initial={{ opacity: 0, x: -100 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-blue-100 hover:border-blue-400 transition-all"
//             >
//               <div className="bg-linear-to-r from-blue-600 to-cyan-600 text-white p-6">
//                 <h3 className="text-3xl font-extrabold">{week.weekTitle || `Week ${index + 1}`}</h3>
//               </div>
//               <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
//                 {week.days?.map((day, i) => (
//                   <div
//                     key={day._id || i}
//                     className="flex flex-col gap-2 bg-gray-50 p-5 rounded-2xl border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition"
//                   >
//                     <span className="font-bold text-blue-700 text-lg whitespace-nowrap">
//                       {day.dayNumber}. {day.title}
//                     </span>
//                     <p className="text-gray-800 leading-relaxed">{day.description || "No description available"}</p>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* REFERENCE LINKS */}
//       {referenceLinks.length > 0 && (
//         <section className="py-16 bg-white">
//           <div className="max-w-5xl mx-auto px-6">
//             <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800">Reference Links</h2>
//             <div className="grid md:grid-cols-3 gap-8">
//               {referenceLinks.map((link, i) => (
//                 <motion.a
//                   key={i}
//                   href={link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={{ scale: 1.08 }}
//                   className="bg-linear-to-r from-blue-600 to-cyan-600 text-white p-8 rounded-3xl shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition"
//                 >
//                   <PlayCircle className="w-16 h-16 mb-4" />
//                   <span className="font-bold text-lg">Watch Video {i + 1}</span>
//                   <ExternalLink className="w-6 h-6 mt-4" />
//                 </motion.a>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* COPYRIGHT */}
//       <footer className="bg-gray-900 text-white py-12 text-center">
//         <p className="text-2xl font-bold">
//           2025 © Copyright <span className="text-cyan-400">TECH-HUB</span>
//           <br />
//           And Design By{" "}
//           <a href="https://jakba.com" className="text-cyan-400 font-bold hover:underline">
//             Jakba.com
//           </a>
//         </p>
//       </footer>
//     </>
//   );
// };

// export default CourseContentView;











import React from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Clock, PlayCircle, ExternalLink } from "lucide-react";
import { useGetCourseContentQuery } from "../redux/slices/courseContentApi";

const CourseContentView = () => {
  const { courseId } = useParams();
  const { data: contentData, isLoading } = useGetCourseContentQuery(courseId);

  if (isLoading) return <p className="mt-16 text-center">Loading course content...</p>;
  if (!contentData) return <p className="mt-16 text-center">No content available for this course.</p>;

  const {
    courseTitle,
    duration,
    weeks = [],
    referenceLinks = [],
    trainerName = "",
  } = contentData;

  return (
    <div className="overflow-x-hidden w-full">
      {/* TOP BLUE HEADING */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-linear-to-r from-blue-700 to-cyan-600 text-white py-20 text-center px-4"
      >
        <h1 className="text-4xl md:text-5xl py-10 font-extrabold wrap-break-words">
          {courseTitle?.toUpperCase()} OUTLINE
        </h1>
      </motion.section>

      {/* COURSE INFO */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Course Content / Lesson Plan</h2>

            <p className="text-xl md:text-2xl text-blue-700 font-semibold wrap-break-words">Course Title: {courseTitle}</p>

            {duration && (
              <p className="text-lg md:text-xl text-gray-700 mt-2 flex items-center justify-center gap-3">
                <Clock className="w-5 h-5" /> Duration:{" "}
                <span className="font-bold text-blue-700">{duration}</span>
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* TRAINER BOX */}
      <section className="py-12 bg-white overflow-x-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex flex-wrap items-center gap-6 bg-linear-to-r from-blue-600 to-cyan-600 text-white p-8 rounded-3xl shadow-2xl"
          >
            <User className="w-16 h-16" />
            <div className="text-left max-w-full wrap-break-words">
              <h3 className="text-2xl font-bold">Trainer Name</h3>
              <p className="text-3xl font-extrabold mt-2 wrap-break-words">{trainerName || "N/A"}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SYLLABUS - WEEKS & DAYS */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          {weeks.map((week, index) => (
            <motion.div
              key={week._id || index}
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-blue-100 hover:border-blue-400 transition-all"
            >
              <div className="bg-linear-to-r from-blue-600 to-cyan-600 text-white p-6">
                <h3 className="text-2xl md:text-3xl font-extrabold wrap-break-words">
                  {week.weekTitle || `Week ${index + 1}`}
                </h3>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {week.days?.map((day, i) => (
                  <div
                    key={day._id || i}
                    className="flex flex-col gap-2 bg-gray-50 p-5 rounded-2xl border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition"
                  >
                    <span className="font-bold text-blue-700 text-lg wrap-break-words">
                      {day.dayNumber}. {day.title}
                    </span>
                    <p className="text-gray-800 leading-relaxed wrap-break-words">
                      {day.description || "No description available"}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* REFERENCE LINKS */}
      {referenceLinks.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-gray-800">Reference Links</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {referenceLinks.map((link, i) => (
                <motion.a
                  key={i}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.08 }}
                  className="bg-linear-to-r from-blue-600 to-cyan-600 text-white p-8 rounded-3xl shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition wrap-break-words"
                >
                  <PlayCircle className="w-16 h-16 mb-4" />
                  <span className="font-bold text-lg wrap-break-words">Watch Video {i + 1}</span>
                  <ExternalLink className="w-6 h-6 mt-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* COPYRIGHT */}
      <footer className="bg-gray-900 text-white py-12 text-center px-4">
        <p className="text-xl md:text-2xl font-bold wrap-break-words">
          2025 © Copyright <span className="text-cyan-400">TECH-HUB</span>
          <br />
          Design By{" "}
          <a href="https://jakba.com" className="text-cyan-400 font-bold hover:underline">
            Jakba.com
          </a>
        </p>
      </footer>
    </div>
  );
};

export default CourseContentView;
