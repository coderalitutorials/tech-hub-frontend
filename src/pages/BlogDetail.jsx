// src/pages/BlogDetail.jsx
// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import { Calendar, User, ArrowLeft } from "lucide-react";

// // Same dummy data (later replace with API)
// const blogs = [
//   {
//     id: 1,
//     title: "AI Ka Naya Daur – Future of Everything!",
//     subtitle: "Machine learning, automation and the next revolution.",
//     content:
//       "Yahan full content aega. Aap chahe to isay paragraphs mein divide kar sakte hain. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec id elit non mi porta gravida at eget metus...",
//     imageUrl: "/homeimages/pic1.jpg",
//     slug: "ai-ka-naya-daur",
//     createdBy: "Ali Raza",
//     createdAt: "2024-11-10",
//   },
//   {
//     id: 2,
//     title: "How to Become a Millionaire Developer",
//     subtitle: "Roadmap, skills, mindset – full breakdown.",
//     content:
//       "Is blog mein hum baat karenge future of developers, freelancing, mindset, roadmap aur sab kuch...",
//     imageUrl: "/homeimages/pic2.jpg",
//     slug: "millionaire-developer",
//     createdBy: "Coding ki Batein",
//     createdAt: "2024-12-01",
//   },
//   {
//     id: 3,
//     title: "SpaceX aur Elon Musk ka Vision",
//     subtitle: "Mars, rockets, humanity ka future.",
//     content:
//       "Space travel ka future SpaceX shape kar raha hai. Mars missions, starship development aur human multi-planet species mission yahan detail mein discuss hai...",
//     imageUrl: "/homeimages/pic3.jpg",
//     slug: "spacex-elon-musk-vision",
//     createdBy: "Ali",
//     createdAt: "2024-12-05",
//   },
// ];

// const BlogDetail = () => {
//   const { slug } = useParams();
//   const navigate = useNavigate();

//   const blog = blogs.find((b) => b.slug === slug);

//   if (!blog)
//     return (
//       <div className="p-10 text-center text-2xl font-semibold text-red-600">
//         Blog Not Found
//       </div>
//     );

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Top Banner */}
//       <div className="relative h-[60vh] w-full overflow-hidden">
//         <img
//           src={blog.imageUrl}
//           className="w-full h-full object-cover"
//           alt={blog.title}
//         />
//         <div className="absolute inset-0 bg-linear-to-b from-black/40 to-black/80"></div>

//         {/* Title Overlay */}
//         <div className="absolute bottom-10 left-10 text-white max-w-3xl">
//           <h1 className="text-4xl sm:text-5xl font-bold">{blog.title}</h1>
//           <p className="text-lg mt-2 opacity-90">{blog.subtitle}</p>

//           {/* Meta */}
//           <div className="flex items-center gap-6 mt-4 text-gray-200">
//             <span className="flex items-center gap-1">
//               <User size={18} /> {blog.createdBy}
//             </span>
//             <span className="flex items-center gap-1">
//               <Calendar size={18} />{" "}
//               {new Date(blog.createdAt).toLocaleDateString()}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Content */}
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="max-w-4xl mx-auto px-5 py-12"
//       >
//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center gap-2 px-4 py-2 mb-6 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition"
//         >
//           <ArrowLeft size={18} /> Back
//         </button>

//         <p className="text-gray-800 leading-8 text-lg whitespace-pre-line">
//           {blog.content}
//         </p>
//       </motion.div>
//     </div>
//   );
// };

// export default BlogDetail;











// src/pages/BlogDetail.jsx
// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import { Calendar, User, ArrowLeft } from "lucide-react";

// // Dummy data (same as BlogList)
// const blogs = [
//   {
//     id: 1,
//     title: "AI Ka Naya Daur – Future of Everything!",
//     subtitle: "Machine learning, automation and the next revolution.",
//     content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. 
// Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. 
// Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. 
// Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat. 
// Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. 
// Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum bibendum augue. 
// Praesent egestas leo in pede. Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales. 
// Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; 
// Aliquam nibh. Mauris ac mauris sed pede pellentesque fermentum. Maecenas adipiscing ante non diam sodales hendrerit.`,
//     imageUrl: "/homeimages/pic1.jpg",
//     slug: "ai-ka-naya-daur",
//     createdBy: "Ali Raza",
//     createdAt: "2024-11-10",
//   },
//   {
//     id: 2,
//     title: "How to Become a Millionaire Developer",
//     subtitle: "Roadmap, skills, mindset – full breakdown.",
//     content: `Yahan hum discuss karenge kaise ek developer millionaire ban sakta hai: 
// Skills, freelancing, mindset, networking, investment aur growth strategies.`,
//     imageUrl: "/homeimages/pic2.jpg",
//     slug: "millionaire-developer",
//     createdBy: "Coding ki Batein",
//     createdAt: "2024-12-01",
//   },
//   {
//     id: 3,
//     title: "SpaceX aur Elon Musk ka Vision",
//     subtitle: "Mars, rockets, humanity ka future.",
//     content: `SpaceX ka vision future of humanity define kar raha hai: 
// Mars colonization, reusable rockets, Starship development, aur multi-planet species ka sapna.`,
//     imageUrl: "/homeimages/pic3.jpg",
//     slug: "spacex-elon-musk-vision",
//     createdBy: "Ali",
//     createdAt: "2024-12-05",
//   },
// ];

// const BlogDetail = () => {
//   const { slug } = useParams();
//   const navigate = useNavigate();

//   // Find blog by slug
//   const blog = blogs.find((b) => b.slug === slug);

//   if (!blog)
//     return (
//       <div className="p-10 text-center text-2xl font-semibold text-red-600">
//         Blog Not Found
//       </div>
//     );

//   return (
//     <div className="min-h-screen bg-gray-50">

//       {/* Banner Image */}
//       <div className="relative h-[60vh] w-full overflow-hidden">
//         <img
//           src={blog.imageUrl}
//           alt={blog.title}
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-linear-to-b from-black/40 to-black/80"></div>

//         {/* Title Overlay */}
//         <div className="absolute bottom-10 left-10 max-w-3xl text-white">
//           <h1 className="text-4xl sm:text-5xl font-bold">{blog.title}</h1>
//           <p className="text-lg mt-2 opacity-90">{blog.subtitle}</p>

//           {/* Meta Info */}
//           <div className="flex items-center gap-6 mt-4 text-gray-200">
//             <span className="flex items-center gap-1">
//               <User size={18} /> {blog.createdBy}
//             </span>
//             <span className="flex items-center gap-1">
//               <Calendar size={18} />{" "}
//               {new Date(blog.createdAt).toLocaleDateString()}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Content */}
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="max-w-4xl mx-auto px-5 py-12"
//       >
//         {/* Back Button */}
//         <button
//           type="button"
//           onClick={() => navigate(-1)}
//           className="flex items-center gap-2 px-4 py-2 mb-6 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition"
//         >
//           <ArrowLeft size={18} /> Back
//         </button>

//         {/* Blog Content */}
//         <p className="text-gray-800 leading-8 text-lg whitespace-pre-line">
//           {blog.content}
//         </p>
//       </motion.div>
//     </div>
//   );
// };

// export default BlogDetail;







import React from "react";
import { useParams } from "react-router-dom";
import { useGetBlogBySlugQuery } from "../redux/slices/blogApiSlice";

const BlogDetail = () => {
  const { slug } = useParams();
  const { data, isLoading } = useGetBlogBySlugQuery(slug);

  if (isLoading) return <p>Loading...</p>;
  if (!data || !data.blog) return <p>Blog not found</p>;

  const blog = data.blog; // Fix: extract blog from data

  return (
    <div className="max-w-4xl mx-auto p-6 mt-20">
      <h1 className="text-3xl font-bold">{blog.title}</h1>
      <p className="text-gray-600">{blog.subtitle}</p>
      {blog.imageUrl && (
        <img src={blog.imageUrl} alt={blog.title} className="my-4 w-full rounded" />
      )}
      <div dangerouslySetInnerHTML={{ __html: blog.content }} />
    </div>
  );
};

export default BlogDetail;



