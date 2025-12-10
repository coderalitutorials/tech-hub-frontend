// src/pages/BlogList.jsx
// import React from "react";
// import { motion } from "framer-motion";
// import { Calendar, User } from "lucide-react";
// import { useNavigate } from "react-router-dom";  
// const blogs = [
//   {
//     id: 1,
//     title: "AI Ka Naya Daur – Future of Everything!",
//     subtitle: "Machine learning, automation and the next revolution.",
//     content: "Lorem ipsum...",
//     imageUrl: "/homeimages/pic1.jpg",
//     slug: "ai-ka-naya-daur",
//     createdBy: "Ali Raza",
//     createdAt: "2024-11-10",
//   },
//   {
//     id: 2,
//     title: "How to Become a Millionaire Developer",
//     subtitle: "Roadmap, skills, mindset – full breakdown.",
//     content: "Lorem ipsum...",
//     imageUrl: "/homeimages/pic2.jpg",
//     slug: "millionaire-developer",
//     createdBy: "Coding ki Batein",
//     createdAt: "2024-12-01",
//   },
//   {
//     id: 3,
//     title: "SpaceX aur Elon Musk ka Vision",
//     subtitle: "Mars, rockets, humanity ka future.",
//     content: "Lorem ipsum...",
//     imageUrl: "/homeimages/pic3.jpg",
//     slug: "spacex-elon-musk-vision",
//     createdBy: "Ali",
//     createdAt: "2024-12-05",
//   },
// ];

// const BlogList = () => {
//       const navigate = useNavigate();  
//   return (
//     <div className="min-h-screen mt-7 bg-gray-50 px-4 sm:px-10 py-16">
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
//           Our Latest <span className="text-blue-600">Blogs</span>
//         </h1>
//         <p className="text-gray-600 mt-3 text-lg">
//           Technology • Business • AI • Inspiration
//         </p>
//       </div>

//       {/* Grid */}
//       <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
//         {blogs.map((blog, index) => (
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: index * 0.1 }}
//             className="group cursor-pointer"
//           >
//             {/* Card */}
//             <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-200">

//               {/* Image Box */}
//               <div className="relative h-60 overflow-hidden">
//                 <img
//                   src={blog.imageUrl}
//                   alt={blog.title}
//                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//                 />
//                 <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-all"></div>

//                 {/* Title Overlay on Hover */}
//                 <h3 className="absolute bottom-4 left-4 right-4 text-xl font-semibold text-white opacity-0 group-hover:opacity-100 transition-all duration-500">
//                   {blog.title}
//                 </h3>
//               </div>

//               {/* Content */}
//               <div className="p-6">
//                 <p className="text-gray-700 line-clamp-2">{blog.subtitle}</p>

//                 {/* Meta Info */}
//                 <div className="flex items-center justify-between mt-6 text-sm text-gray-500">
//                   <div className="flex items-center gap-1">
//                     <User size={16} />
//                     {blog.createdBy}
//                   </div>

//                   <div className="flex items-center gap-1">
//                     <Calendar size={16} />
//                     {new Date(blog.createdAt).toLocaleDateString()}
//                   </div>
//                 </div>

//                <button
//       onClick={() => navigate(`/blog/${blog.slug}`)}
//       className="mt-5 w-full py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all"
//     >
//       Read More →
//     </button>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BlogList;





// import React from "react";
// import { useGetBlogsQuery } from "../redux/slices/blogApiSlice";
// import { useNavigate } from "react-router-dom";

// const BlogList = () => {
//   const { data, isLoading } = useGetBlogsQuery();
//   const blogs = data?.blogs || [];
//   const navigate = useNavigate();

//   if (isLoading) return <p>Loading...</p>;

//   return (
//     <div className="grid sm:grid-cols-2 mt-[200px] lg:grid-cols-3 gap-6">
//       {blogs.map(blog => (
//         <div key={blog._id} className="p-4 border rounded shadow">
//           {/* Blog Image */}
//           {blog.imageUrl && (
//             <img
//               src={blog.imageUrl}
//               alt={blog.title}
//               className="w-full h-48 object-cover rounded mb-2"
//             />
//           )}

//           <h3 className="text-lg font-bold">{blog.title}</h3>
//           <p>{blog.subtitle}</p>
//           <button
//             onClick={() => navigate(`/blog/${blog.slug}`)}
//             className="mt-2 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
//           >
//             Read More
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default BlogList;






// src/pages/BlogList.jsx
// src/pages/BlogList.jsx
// src/pages/BlogList.jsx
// src/pages/BlogList.jsx
// src/pages/BlogList.jsx
// src/pages/BlogList.jsx
// import React from "react";
// import { motion } from "framer-motion";
// import { Calendar, User } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { useGetBlogsQuery } from "../redux/slices/blogApiSlice";

// const BlogList = () => {
//   const { data, isLoading } = useGetBlogsQuery();
//   const blogs = data?.blogs || [];
//   const navigate = useNavigate();

//   if (isLoading) return <p className="text-center mt-20">Loading...</p>;
//   if (blogs.length === 0) return <p className="text-center mt-20">No blogs available.</p>;

//   return (
//     <div className="min-h-screen mt-7 bg-gray-50 px-4 sm:px-10 py-16">
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
//           Our Latest <span className="text-blue-600">Blogs</span>
//         </h1>
//         <p className="text-gray-600 mt-3 text-lg">
//           Technology • Business • AI • Inspiration
//         </p>
//       </div>

//       {/* Grid */}
//       <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
//         {blogs.map((blog, index) => (
//           <motion.div
//             key={blog._id}
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: index * 0.1 }}
//             whileHover={{ scale: 1.05 }}
//             className="group cursor-pointer"
//           >
//             {/* Card */}
//             <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-200 flex flex-col h-full transition-shadow duration-300 hover:shadow-2xl">

//               {/* Image Box */}
//               <div className="relative h-60 overflow-hidden">
//                 {blog.imageUrl && (
//                   <img
//                     src={blog.imageUrl}
//                     alt={blog.title}
//                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   />
//                 )}
//               </div>

//               {/* Content Box */}
//               <div className="p-6 flex flex-col flex-1">
//                 {/* Title */}
//                 <h3 className="text-lg font-bold text-gray-900 line-clamp-2">
//                   {blog.title}
//                 </h3>

//                 {/* Subtitle / Short content */}
//                 <p className="text-gray-700 mt-2 line-clamp-3">
//                   {blog.subtitle || blog.content.replace(/<[^>]+>/g, "")}
//                 </p>

//                 {/* Meta Info */}
//                 <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
//                   <div className="flex items-center gap-1">
//                     <User size={16} />
//                     {blog.createdBy?.name || "Unknown"}
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <Calendar size={16} />
//                     {new Date(blog.createdAt).toLocaleDateString()}
//                   </div>
//                 </div>

//                 {/* Read More Button */}
//                 <button
//                   onClick={() => navigate(`/blog/${blog.slug}`)}
//                   className="mt-4 w-full py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all"
//                 >
//                   Read More →
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BlogList;





// src/pages/BlogList.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useGetBlogsQuery } from '../redux/slices/blogApiSlice';

const BlogList = () => {
  const { data, isLoading } = useGetBlogsQuery();
  const blogs = data?.blogs || [];
  const navigate = useNavigate();

  if (isLoading) return <p className="text-center mt-10 text-gray-400">Loading blogs...</p>;
  if (blogs.length === 0) return <p className="text-center mt-10 text-gray-400">No blogs available.</p>;

  return (
    <div className="min-h-screen bg-black pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
        >
          Our Latest <span className="text-cyan-400 drop-shadow-2xl">Blogs</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg sm:text-xl md:text-2xl text-gray-400 font-medium mb-2 max-w-4xl mx-auto"
        >
          Technology • Business • AI • Inspiration
        </motion.p>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog._id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12, duration: 0.7 }}
              whileHover={{ y: -10, scale: 1.06 }}
              className="group relative cursor-pointer"
              onClick={() => navigate(`/blog/${blog.slug}`)}
            >
              {/* Card */}
              <div className="bg-gray-900/95 backdrop-blur-xl rounded-3xl overflow-hidden border border-cyan-800/40 hover:border-cyan-500 shadow-2xl hover:shadow-cyan-600/50 transition-all duration-500 flex flex-col h-full">
                
                {/* Image Box */}
                <div className="relative h-64 overflow-hidden">
                  {blog.imageUrl && (
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-extrabold text-white group-hover:text-cyan-300 line-clamp-2 mb-2">
                    {blog.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                    {blog.subtitle || blog.content.replace(/<[^>]+>/g, "")}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <User size={16} />
                      {blog.createdBy?.name || "Unknown"}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Read More Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/blog/${blog.slug}`);
                    }}
                    className="mt-auto w-full py-2 rounded-xl bg-cyan-600 text-white font-semibold hover:bg-cyan-500 transition-all shadow-lg hover:shadow-cyan-500/50"
                  >
                    Read More →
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

export default BlogList;