// // // src/pages/admin/AdminDashboard.jsx
// import React, { useState } from "react";
// import { FiUsers, FiMenu, FiBookOpen, FiFileText } from "react-icons/fi";
// import EnrollmentCards from "./EnrollmentCard";
// import { useGetEnrollmentsQuery } from "../../redux/slices/enrollmentApiSlice";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("enrollments");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { data, isLoading, isError } = useGetEnrollmentsQuery();

//   return (
//     <div className="flex min-h-screen bg-gray-100 mt-16">

//       {/* MOBILE TOP BAR */}
//       <div className="md:hidden fixed top-0 left-0 w-full bg-white shadow p-4 flex justify-between items-center z-50">
//         <h1 className="text-xl font-bold">Admin Panel</h1>
//         <FiMenu size={26} onClick={() => setSidebarOpen(!sidebarOpen)} />
//       </div>

//       {/* SIDEBAR */}

//       <aside
//   className={`bg-gray-100 text-gray-800 w-64 h-screen fixed md:static top-0 left-0 shadow-lg p-5 overflow-y-auto transition-transform duration-300 z-40 
//   ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
// >
//   <h2 className="text-2xl font-bold mb-6 hidden md:block">Admin Panel</h2>
//   <nav className="space-y-3">
//     <button
//       onClick={() => { setActiveTab("enrollments"); setSidebarOpen(false); }}
//       className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "enrollments" ? "bg-blue-300" : "hover:bg-blue-200"}`}
//     >
//       <FiUsers className="text-xl" />
//       Enrollments
//     </button>

//     <button
//       onClick={() => { setActiveTab("courses"); setSidebarOpen(false); }}
//       className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "courses" ? "bg-blue-300" : "hover:bg-blue-200"}`}
//     >
//       <FiBookOpen className="text-xl" />
//       Courses
//     </button>

//     <button
//       onClick={() => { setActiveTab("blogs"); setSidebarOpen(false); }}
//       className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "blogs" ? "bg-blue-300" : "hover:bg-blue-200"}`}
//     >
//       <FiFileText className="text-xl" />
//       Blogs
//     </button>
//   </nav>
// </aside>


//       {/* MAIN CONTENT */}
//       <main className="flex-1 p-6 md:ml-0 mt-16 md:mt-0">
//         {activeTab === "enrollments" && (
//           <>
//             <h1 className="text-2xl font-bold mb-6">Enrollments</h1>
//             {isLoading ? (
//               <p>Loading...</p>
//             ) : isError ? (
//               <p>Error fetching enrollments</p>
//             ) : (
//               <EnrollmentCards enrollments={data?.enrollments} />
//             )}
//           </>
//         )}

//         {activeTab === "courses" && <h2 className="text-gray-500 text-lg">Courses section coming soon…</h2>}
//         {activeTab === "blogs" && <h2 className="text-gray-500 text-lg">Blogs section coming soon…</h2>}
//       </main>
//     </div>
//   );
// };

// export default AdminDashboard;






// src/pages/admin/AdminDashboard.jsx
// import React, { useState } from "react";
// import { FiUsers, FiMenu, FiBookOpen, FiFileText } from "react-icons/fi";
// import EnrollmentCards from "./EnrollmentCard";
// import { useGetEnrollmentsQuery } from "../../redux/slices/enrollmentApiSlice";
// import { useNavigate } from "react-router-dom";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("enrollments");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { data, isLoading, isError } = useGetEnrollmentsQuery();
//   const navigate = useNavigate();

//   return (
//     <div className="flex min-h-screen bg-gray-100 mt-16">

//       {/* MOBILE TOP BAR */}
//       <div className="md:hidden fixed top-0 left-0 w-full bg-white shadow p-4 flex justify-between items-center z-50">
//         <h1 className="text-xl font-bold">Admin Panel</h1>
//         <FiMenu size={26} onClick={() => setSidebarOpen(!sidebarOpen)} />
//       </div>

//       {/* SIDEBAR */}
//       <aside
//         className={`bg-gray-100 text-gray-800 w-64 h-screen fixed md:static top-0 left-0 shadow-lg p-5 overflow-y-auto transition-transform duration-300 z-40 
//         ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
//       >
//         <h2 className="text-2xl font-bold mb-6 hidden md:block">Admin Panel</h2>
//         <nav className="space-y-3">
//           <button
//             onClick={() => { setActiveTab("enrollments"); setSidebarOpen(false); }}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "enrollments" ? "bg-blue-300" : "hover:bg-blue-200"}`}
//           >
//             <FiUsers className="text-xl" />
//             Enrollments
//           </button>

//           <button
//             onClick={() => { setActiveTab("courses"); setSidebarOpen(false); }}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "courses" ? "bg-blue-300" : "hover:bg-blue-200"}`}
//           >
//             <FiBookOpen className="text-xl" />
//             Courses
//           </button>

//           <button
//             onClick={() => { setActiveTab("blogs"); setSidebarOpen(false); }}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "blogs" ? "bg-blue-300" : "hover:bg-blue-200"}`}
//           >
//             <FiFileText className="text-xl" />
//             Blogs
//           </button>
//         </nav>
//       </aside>

//       {/* MAIN CONTENT */}
//       <main className="flex-1 p-6 md:ml-0 mt-16 md:mt-0">
//         {activeTab === "enrollments" && (
//           <>
//             <h1 className="text-2xl font-bold mb-6">Enrollments</h1>
//             {isLoading ? (
//               <p>Loading...</p>
//             ) : isError ? (
//               <p>Error fetching enrollments</p>
//             ) : (
//               <EnrollmentCards enrollments={data?.enrollments} />
//             )}
//           </>
//         )}

//         {activeTab === "courses" && (
//           <div>
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-2xl font-bold">Courses</h1>
//               <button
//                 onClick={() => navigate("/admin/add-course")}
//                 className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//               >
//                 Add New Course
//               </button>
//             </div>
//             <div className="text-gray-500 text-lg">No courses yet.</div>
//           </div>
//         )}

//         {activeTab === "blogs" && (
//           <h2 className="text-gray-500 text-lg">Blogs section coming soon…</h2>
//         )}
//       </main>
//     </div>
//   );
// };

// export default AdminDashboard;












// import React, { useState } from "react";
// import { FiUsers, FiMenu, FiBookOpen, FiFileText } from "react-icons/fi";
// import { useGetEnrollmentsQuery } from "../../redux/slices/enrollmentApiSlice";
// import { useGetCoursesQuery, useDeleteCourseMutation } from "../../redux/slices/courseApiSlice";
// import { useNavigate } from "react-router-dom";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("enrollments");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { data: enrollments, isLoading: enrollLoading, isError: enrollError } = useGetEnrollmentsQuery();
//   const { data: coursesData, isLoading: coursesLoading } = useGetCoursesQuery();
//   const [deleteCourse] = useDeleteCourseMutation();
//   const navigate = useNavigate();

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this course?")) {
//       try {
//         await deleteCourse(id).unwrap();
//         alert("Course deleted successfully!");
//       } catch (err) {
//         alert("Failed to delete course.");
//       }
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100 mt-16">
//       {/* Sidebar */}
//       <aside className={`bg-gray-100 text-gray-800 w-64 h-screen fixed md:static top-0 left-0 shadow-lg p-5 overflow-y-auto transition-transform duration-300 z-40 ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
//         <h2 className="text-2xl font-bold mb-6 hidden md:block">Admin Panel</h2>
//         <nav className="space-y-3">
//           <button onClick={() => { setActiveTab("enrollments"); setSidebarOpen(false); }} className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "enrollments" ? "bg-blue-300" : "hover:bg-blue-200"}`}><FiUsers className="text-xl" /> Enrollments</button>
//           <button onClick={() => { setActiveTab("courses"); setSidebarOpen(false); }} className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "courses" ? "bg-blue-300" : "hover:bg-blue-200"}`}><FiBookOpen className="text-xl" /> Courses</button>
//           <button onClick={() => { setActiveTab("blogs"); setSidebarOpen(false); }} className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "blogs" ? "bg-blue-300" : "hover:bg-blue-200"}`}><FiFileText className="text-xl" /> Blogs</button>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 md:ml-0 mt-16 md:mt-0">
//         {activeTab === "enrollments" && (
//           <>
//             <h1 className="text-2xl font-bold mb-6">Enrollments</h1>
//             {enrollLoading ? <p>Loading...</p> : enrollError ? <p>Error fetching enrollments</p> : <pre>{JSON.stringify(enrollments, null, 2)}</pre>}
//           </>
//         )}

//         {activeTab === "courses" && (
//           <div>
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-2xl font-bold">Courses</h1>
//               <button onClick={() => navigate("/admin/add-course")} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Add New Course</button>
//             </div>

//             {coursesLoading ? (
//               <p>Loading courses...</p>
//             ) : coursesData?.length === 0 ? (
//               <div className="text-gray-500 text-lg">No courses yet.</div>
//             ) : (
//               <table className="w-full table-auto border border-gray-300">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="border px-4 py-2">Title</th>
//                     <th className="border px-4 py-2">Image</th>
//                     <th className="border px-4 py-2">Price</th>
//                     <th className="border px-4 py-2">Rating</th>
//                     <th className="border px-4 py-2">Published</th>
//                     <th className="border px-4 py-2">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {coursesData?.map((course) => (
//                     <tr key={course._id}>
//                       <td className="border px-4 py-2">{course.title}</td>
//                       <td className="border px-4 py-2"><img src={course.image} alt={course.title} className="w-24 h-16 object-cover rounded" /></td>
//                       <td className="border px-4 py-2">{course.price}</td>
//                       <td className="border px-4 py-2">{course.rating}</td>
//                       <td className="border px-4 py-2">{course.published ? "Yes" : "No"}</td>
//                       <td className="border px-4 py-2 flex gap-2">
//                         <button onClick={() => navigate(`/admin/add-course`)} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600">Update</button>
//                         <button onClick={() => handleDelete(course._id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">Delete</button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         )}

//         {activeTab === "blogs" && <h2 className="text-gray-500 text-lg">Blogs section coming soon…</h2>}
//       </main>
//     </div>
//   );
// };

// export default AdminDashboard;







// import React, { useState } from "react";
// import { FiUsers, FiMenu, FiBookOpen, FiFileText } from "react-icons/fi";
// import EnrollmentCards from "./EnrollmentCard"; // ✅ use this
// import { useGetEnrollmentsQuery } from "../../redux/slices/enrollmentApiSlice";
// import { useGetCoursesQuery, useDeleteCourseMutation } from "../../redux/slices/courseApiSlice";
// import { useNavigate } from "react-router-dom";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("enrollments");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { data: enrollments, isLoading: enrollLoading, isError: enrollError } = useGetEnrollmentsQuery();
//   const { data: coursesData, isLoading: coursesLoading } = useGetCoursesQuery();
//   const [deleteCourse] = useDeleteCourseMutation();
//   const navigate = useNavigate();

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this course?")) {
//       try {
//         await deleteCourse(id).unwrap();
//         alert("Course deleted successfully!");
//       } catch (err) {
//         alert("Failed to delete course.");
//       }
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100 mt-16">
//       {/* Sidebar */}
//       <aside className={`bg-gray-100 text-gray-800 w-64 h-screen fixed md:static top-0 left-0 shadow-lg p-5 overflow-y-auto transition-transform duration-300 z-40 ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
//         <h2 className="text-2xl font-bold mb-6 hidden md:block">Admin Panel</h2>
//         <nav className="space-y-3">
//           <button onClick={() => { setActiveTab("enrollments"); setSidebarOpen(false); }} className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "enrollments" ? "bg-blue-300" : "hover:bg-blue-200"}`}><FiUsers className="text-xl" /> Enrollments</button>
//           <button onClick={() => { setActiveTab("courses"); setSidebarOpen(false); }} className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "courses" ? "bg-blue-300" : "hover:bg-blue-200"}`}><FiBookOpen className="text-xl" /> Courses</button>
//           <button onClick={() => { setActiveTab("blogs"); setSidebarOpen(false); }} className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "blogs" ? "bg-blue-300" : "hover:bg-blue-200"}`}><FiFileText className="text-xl" /> Blogs</button>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 md:ml-0 mt-16 md:mt-0">
//         {activeTab === "enrollments" && (
//           <>
//             <h1 className="text-2xl font-bold mb-6">Enrollments</h1>
//             {enrollLoading ? (
//               <p>Loading...</p>
//             ) : enrollError ? (
//               <p>Error fetching enrollments</p>
//             ) : (
//               <EnrollmentCards enrollments={enrollments?.enrollments} /> // ✅ proper card view
//             )}
//           </>
//         )}

//         {activeTab === "courses" && (
//           <div>
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-2xl font-bold">Courses</h1>
//               <button onClick={() => navigate("/admin/add-course")} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Add New Course</button>
//             </div>

//             {coursesLoading ? (
//               <p>Loading courses...</p>
//             ) : coursesData?.length === 0 ? (
//               <div className="text-gray-500 text-lg">No courses yet.</div>
//             ) : (
//               <table className="w-full table-auto border border-gray-300">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="border px-4 py-2">Title</th>
//                     <th className="border px-4 py-2">Image</th>
//                     <th className="border px-4 py-2">Price</th>
//                     <th className="border px-4 py-2">Rating</th>
//                     <th className="border px-4 py-2">Published</th>
//                     <th className="border px-4 py-2">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {coursesData?.map((course) => (
//                     <tr key={course._id}>
//                       <td className="border px-4 py-2">{course.title}</td>
//                       <td className="border px-4 py-2"><img src={course.image} alt={course.title} className="w-24 h-16 object-cover rounded" /></td>
//                       <td className="border px-4 py-2">{course.price}</td>
//                       <td className="border px-4 py-2">{course.rating}</td>
//                       <td className="border px-4 py-2">{course.published ? "Yes" : "No"}</td>
//                       <td className="border-b border-r px-4 py-6 flex gap-2">
//                         <button onClick={() => navigate(`/admin/add-course`)} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600">Update</button>
//                         <button onClick={() => handleDelete(course._id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">Delete</button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         )}

//         {activeTab === "blogs" && <h2 className="text-gray-500 text-lg">Blogs section coming soon…</h2>}
//       </main>
//     </div>
//   );
// };

// export default AdminDashboard;











// import React, { useState } from "react";
// import { FiUsers, FiMenu, FiBookOpen, FiFileText } from "react-icons/fi";
// import EnrollmentCards from "./EnrollmentCard";
// import { useGetEnrollmentsQuery } from "../../redux/slices/enrollmentApiSlice";
// import { useGetCoursesQuery, useDeleteCourseMutation } from "../../redux/slices/courseApiSlice";
// import { useNavigate } from "react-router-dom";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("enrollments");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { data: enrollments, isLoading: enrollLoading, isError: enrollError } = useGetEnrollmentsQuery();
//   const { data: coursesData, isLoading: coursesLoading } = useGetCoursesQuery();
//   const [deleteCourse] = useDeleteCourseMutation();
//   const navigate = useNavigate();

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this course?")) {
//       try {
//         await deleteCourse(id).unwrap();
//         alert("Course deleted successfully!");
//       } catch (err) {
//         alert("Failed to delete course.");
//       }
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100 mt-16">
//       {/* Sidebar */}
//       <aside className={`bg-gray-100 text-gray-800 w-64 h-screen fixed md:static top-0 left-0 shadow-lg p-5 overflow-y-auto transition-transform duration-300 z-40 ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
//         <h2 className="text-2xl font-bold mb-6 hidden md:block">Admin Panel</h2>
//         <nav className="space-y-3">
//           <button onClick={() => { setActiveTab("enrollments"); setSidebarOpen(false); }} className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "enrollments" ? "bg-blue-300" : "hover:bg-blue-200"}`}><FiUsers className="text-xl" /> Enrollments</button>
//           <button onClick={() => { setActiveTab("courses"); setSidebarOpen(false); }} className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "courses" ? "bg-blue-300" : "hover:bg-blue-200"}`}><FiBookOpen className="text-xl" /> Courses</button>
//           <button onClick={() => { setActiveTab("blogs"); setSidebarOpen(false); }} className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${activeTab === "blogs" ? "bg-blue-300" : "hover:bg-blue-200"}`}><FiFileText className="text-xl" /> Blogs</button>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 md:ml-0 mt-16 md:mt-0">
//         {activeTab === "enrollments" && (
//           <>
//             <h1 className="text-2xl font-bold mb-6">Enrollments</h1>
//             {enrollLoading ? <p>Loading...</p> : enrollError ? <p>Error fetching enrollments</p> : <EnrollmentCards enrollments={enrollments?.enrollments} />}
//           </>
//         )}

//         {activeTab === "courses" && (
//           <div>
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-2xl font-bold">Courses</h1>
//               <button onClick={() => navigate("/admin/add-course")} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Add New Course</button>
//             </div>

//             {coursesLoading ? (
//               <p>Loading courses...</p>
//             ) : coursesData?.length === 0 ? (
//               <div className="text-gray-500 text-lg">No courses yet.</div>
//             ) : (
//               <table className="w-full table-auto border border-gray-300">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="border px-4 py-2">Title</th>
//                     <th className="border px-4 py-2">Image</th>
//                     <th className="border px-4 py-2">Price</th>
//                     <th className="border px-4 py-2">Actions</th> {/* Removed Rating, added Add Course Content */}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {coursesData?.map((course) => (
//                     <tr key={course._id}>
//                       <td className="border px-4 py-2">{course.title}</td>
//                       <td className="border px-4 py-2"><img src={course.image} alt={course.title} className="w-24 h-16 object-cover rounded" /></td>
//                       <td className="border px-4 py-2">{course.price}</td>
//                       <td className="border-b border-r px-4 py-6 flex gap-2 flex-wrap">
//                         <button onClick={() => navigate(`/admin/add-course/${course._id}`)} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600">Update</button>
//                         <button onClick={() => handleDelete(course._id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">Delete</button>
//                         <button onClick={() => navigate(`/admin/course-content/${course._id}`)} className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700">Add Course Content</button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         )}

//         {activeTab === "blogs" && <h2 className="text-gray-500 text-lg">Blogs section coming soon…</h2>}
//       </main>
//     </div>
//   );
// };

// export default AdminDashboard;







// import React, { useState } from "react";
// import { FiUsers, FiBookOpen, FiFileText } from "react-icons/fi";
// import EnrollmentCards from "./EnrollmentCard";
// import { useGetEnrollmentsQuery } from "../../redux/slices/enrollmentApiSlice";
// import { useGetCoursesQuery, useDeleteCourseMutation } from "../../redux/slices/courseApiSlice";
// import { useNavigate } from "react-router-dom";
// import { Toaster, toast } from "react-hot-toast";
// import AdminBlogList from "./blog/AdminBlogList";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("enrollments");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [confirmDeleteId, setConfirmDeleteId] = useState(null);

//   const { data: enrollments, isLoading: enrollLoading, isError: enrollError } = useGetEnrollmentsQuery();
//   const { data: coursesData, isLoading: coursesLoading } = useGetCoursesQuery();
//   const [deleteCourse] = useDeleteCourseMutation();
//   const navigate = useNavigate();

//   const handleDelete = async (id) => {
//     try {
//       await deleteCourse(id).unwrap();
//       toast.success("Course deleted successfully!");
//       setConfirmDeleteId(null);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to delete course.");
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100 mt-16">
//       <Toaster position="top-right" />

//       {/* Sidebar */}
//       <aside
//         className={`bg-gray-100 text-gray-800 w-64 h-screen fixed md:static top-0 left-0 shadow-lg p-5 overflow-y-auto transition-transform duration-300 z-40 ${
//           sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
//         }`}
//       >
//         <h2 className="text-2xl font-bold mb-6 hidden md:block">Admin Panel</h2>
//         <nav className="space-y-3">
//           <button
//             onClick={() => {
//               setActiveTab("enrollments");
//               setSidebarOpen(false);
//             }}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//               activeTab === "enrollments" ? "bg-blue-300" : "hover:bg-blue-200"
//             }`}
//           >
//             <FiUsers className="text-xl" /> Enrollments
//           </button>

//           <button
//             onClick={() => {
//               setActiveTab("courses");
//               setSidebarOpen(false);
//             }}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//               activeTab === "courses" ? "bg-blue-300" : "hover:bg-blue-200"
//             }`}
//           >
//             <FiBookOpen className="text-xl" /> Courses
//           </button>

//           <button
//             onClick={() => {
//               setActiveTab("blogs");
//               setSidebarOpen(false);
//             }}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//               activeTab === "blogs" ? "bg-blue-300" : "hover:bg-blue-200"
//             }`}
//           >
//             <FiFileText className="text-xl" /> Blogs
//           </button>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 md:ml-0 mt-16 md:mt-0">
//         {/* Enrollments */}
//         {activeTab === "enrollments" && (
//           <>
//             <h1 className="text-2xl font-bold mb-6">Enrollments</h1>
//             {enrollLoading ? (
//               <p>Loading...</p>
//             ) : enrollError ? (
//               <p>Error fetching enrollments</p>
//             ) : (
//               <EnrollmentCards enrollments={enrollments?.enrollments} />
//             )}
//           </>
//         )}

//         {/* Courses */}
//         {activeTab === "courses" && (
//           <div>
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-2xl font-bold">Courses</h1>
//               <button
//                 onClick={() => navigate("/admin/add-course")}
//                 className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//               >
//                 Add New Course
//               </button>
//             </div>

//             {coursesLoading ? (
//               <p>Loading courses...</p>
//             ) : coursesData?.length === 0 ? (
//               <div className="text-gray-500 text-lg">No courses yet.</div>
//             ) : (
//               <table className="w-full table-auto border border-gray-300">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="border px-4 py-2">Title</th>
//                     <th className="border px-4 py-2">Image</th>
//                     <th className="border px-4 py-2">Price</th>
//                     <th className="border px-4 py-2">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {coursesData?.map((course) => (
//                     <tr key={course._id}>
//                       <td className="border px-4 py-2">{course.title}</td>
//                       <td className="border px-4 py-2">
//                         <img
//                           src={course.image}
//                           alt={course.title}
//                           className="w-24 h-16 object-cover rounded"
//                         />
//                       </td>
//                       <td className="border px-4 py-2">{course.price}</td>
//                       <td className="border-b border-r px-4 py-6 flex gap-2 flex-wrap">
//                         <button
//                           onClick={() => navigate(`/admin/add-course/${course._id}`)}
//                           className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//                         >
//                           Update
//                         </button>
//                         <button
//                           onClick={() => setConfirmDeleteId(course._id)}
//                           className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//                         >
//                           Delete
//                         </button>
//                         <button
//                           onClick={() => navigate(`/admin/course-content/${course._id}`)}
//                           className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
//                         >
//                           Add Course Content
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}

//             {/* Confirm Delete Popup */}
//             {confirmDeleteId && (
//               <div className="fixed top-20 right-5 z-50">
//                 <div className="bg-blue-600 text-white p-4 rounded-lg shadow-lg flex flex-col gap-3 w-64">
//                   <h3 className="font-bold text-sm">
//                     Are you sure you want to delete this course?
//                   </h3>
//                   <div className="flex justify-end gap-2">
//                     <button
//                       onClick={() => handleDelete(confirmDeleteId)}
//                       className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-xs"
//                     >
//                       Delete
//                     </button>
//                     <button
//                       onClick={() => setConfirmDeleteId(null)}
//                       className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400 text-xs text-black"
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Blogs */}
//         {activeTab === "blogs" && (
//           <AdminBlogList/>
//         )}
//       </main>
//     </div>
//   );
// };

// export default AdminDashboard;











// import React, { useState } from "react";
// import { FiUsers, FiBookOpen, FiFileText } from "react-icons/fi";
// import EnrollmentCards from "./EnrollmentCard";
// import { useGetEnrollmentsQuery } from "../../redux/slices/enrollmentApiSlice";
// import {
//   useGetCoursesQuery,
//   useDeleteCourseMutation,
// } from "../../redux/slices/courseApiSlice";
// import { useNavigate } from "react-router-dom";
// import { Toaster, toast } from "react-hot-toast";

// // ✅ Import Blog API hooks
// import { useGetBlogsQuery, useDeleteBlogMutation } from "../../redux/slices/blogApiSlice";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("enrollments");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [confirmDeleteId, setConfirmDeleteId] = useState(null);

//   const { data: enrollments, isLoading: enrollLoading, isError: enrollError } = useGetEnrollmentsQuery();
//   const { data: coursesData, isLoading: coursesLoading } = useGetCoursesQuery();
//   const [deleteCourse] = useDeleteCourseMutation();
//   const navigate = useNavigate();

//   // ===== Blog hooks =====
//   const { data: blogsData, isLoading: blogsLoading } = useGetBlogsQuery();
//   const [deleteBlog] = useDeleteBlogMutation();

//   const handleDeleteCourse = async (id) => {
//     try {
//       await deleteCourse(id).unwrap();
//       toast.success("Course deleted successfully!");
//       setConfirmDeleteId(null);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to delete course.");
//     }
//   };

//   const handleDeleteBlog = async (id) => {
//     try {
//       await deleteBlog(id).unwrap();
//       toast.success("Blog deleted successfully!");
//       setConfirmDeleteId(null);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to delete blog.");
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100 mt-16">
//       <Toaster position="top-right" />

//       {/* Sidebar */}
//       <aside
//         className={`bg-gray-100 text-gray-800 w-64 h-screen fixed md:static top-0 left-0 shadow-lg p-5 overflow-y-auto transition-transform duration-300 z-40 ${
//           sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
//         }`}
//       >
//         <h2 className="text-2xl font-bold mb-6 hidden md:block">Admin Panel</h2>
//         <nav className="space-y-3">
//           <button
//             onClick={() => {
//               setActiveTab("enrollments");
//               setSidebarOpen(false);
//             }}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//               activeTab === "enrollments" ? "bg-blue-300" : "hover:bg-blue-200"
//             }`}
//           >
//             <FiUsers className="text-xl" /> Enrollments
//           </button>
//           <button
//             onClick={() => {
//               setActiveTab("courses");
//               setSidebarOpen(false);
//             }}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//               activeTab === "courses" ? "bg-blue-300" : "hover:bg-blue-200"
//             }`}
//           >
//             <FiBookOpen className="text-xl" /> Courses
//           </button>
//           <button
//             onClick={() => {
//               setActiveTab("blogs");
//               setSidebarOpen(false);
//             }}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//               activeTab === "blogs" ? "bg-blue-300" : "hover:bg-blue-200"
//             }`}
//           >
//             <FiFileText className="text-xl" /> Blogs
//           </button>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 md:ml-0 mt-16 md:mt-0">

//         {/* Enrollments */}
//         {activeTab === "enrollments" && (
//           <>
//             <h1 className="text-2xl font-bold mb-6">Enrollments</h1>
//             {enrollLoading ? (
//               <p>Loading...</p>
//             ) : enrollError ? (
//               <p>Error fetching enrollments</p>
//             ) : (
//               <EnrollmentCards enrollments={enrollments?.enrollments} />
//             )}
//           </>
//         )}

//         {/* Courses */}
//         {activeTab === "courses" && (
//           <div>
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-2xl font-bold">Courses</h1>
//               <button
//                 onClick={() => navigate("/admin/add-course")}
//                 className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//               >
//                 Add New Course
//               </button>
//             </div>
//             {coursesLoading ? (
//               <p>Loading courses...</p>
//             ) : coursesData?.length === 0 ? (
//               <div className="text-gray-500 text-lg">No courses yet.</div>
//             ) : (
//               <table className="w-full table-auto border border-gray-300">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="border px-4 py-2">Title</th>
//                     <th className="border px-4 py-2">Image</th>
//                     <th className="border px-4 py-2">Price</th>
//                     <th className="border px-4 py-2">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {coursesData?.map((course) => (
//                     <tr key={course._id}>
//                       <td className="border px-4 py-2">{course.title}</td>
//                       <td className="border px-4 py-2">
//                         <img
//                           src={course.image}
//                           alt={course.title}
//                           className="w-24 h-16 object-cover rounded"
//                         />
//                       </td>
//                       <td className="border px-4 py-2">{course.price}</td>
//                       <td className="border-b border-r px-4 py-6 flex gap-2 flex-wrap">
//                         <button
//                           onClick={() => navigate(`/admin/add-course/${course._id}`)}
//                           className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//                         >
//                           Update
//                         </button>
//                         <button
//                           onClick={() => setConfirmDeleteId(course._id)}
//                           className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//                         >
//                           Delete
//                         </button>
//                         <button
//                           onClick={() => navigate(`/admin/course-content/${course._id}`)}
//                           className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
//                         >
//                           Add Course Content
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         )}

//         {/* Blogs */}
//         {activeTab === "blogs" && (
//           <div>
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-2xl font-bold">Blogs</h1>
//               <button
//                 onClick={() => navigate("/admin/blog/create")}
//                 className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//               >
//                 Create Blog
//               </button>
//             </div>

//             {blogsLoading ? (
//               <p>Loading blogs...</p>
//             ) : blogsData?.length === 0 ? (
//               <div className="text-gray-500 text-lg">No blogs yet.</div>
//             ) : (
//               <table className="w-full table-auto border border-gray-300">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="border px-4 py-2">Title</th>
//                     <th className="border px-4 py-2">Created By</th>
//                     <th className="border px-4 py-2">Created At</th>
//                     <th className="border px-4 py-2">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {blogsData.map((blog) => (
//                     <tr key={blog._id}>
//                       <td className="border px-4 py-2">{blog.title}</td>
//                       <td className="border px-4 py-2">{blog.createdBy}</td>
//                       <td className="border px-4 py-2">
//                         {new Date(blog.createdAt).toLocaleDateString()}
//                       </td>
//                       <td className="border-b border-r px-4 py-6 flex gap-2 flex-wrap">
//                         <button
//                           onClick={() => navigate(`/admin/blog/edit/${blog._id}`)}
//                           className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//                         >
//                           Edit
//                         </button>
//                         <button
//                           onClick={() => handleDeleteBlog(blog._id)}
//                           className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default AdminDashboard;








// src/pages/admin/AdminDashboard.jsx
// import React, { useState } from "react";
// import { FiUsers, FiBookOpen, FiFileText } from "react-icons/fi";
// import EnrollmentCards from "./EnrollmentCard";
// import { useGetEnrollmentsQuery } from "../../redux/slices/enrollmentApiSlice";
// import { useGetCoursesQuery, useDeleteCourseMutation } from "../../redux/slices/courseApiSlice";
// import { useGetBlogsQuery, useDeleteBlogMutation } from "../../redux/slices/blogApiSlice";
// import { useNavigate } from "react-router-dom";
// import { Toaster, toast } from "react-hot-toast";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("enrollments");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [confirmDeleteId, setConfirmDeleteId] = useState(null);
//   const [deleteType, setDeleteType] = useState(""); // "course" or "blog"

//   const navigate = useNavigate();

//   // Enrollments
//   const { data: enrollments, isLoading: enrollLoading, isError: enrollError } = useGetEnrollmentsQuery();

//   // Courses
//   const { data: coursesData, isLoading: coursesLoading } = useGetCoursesQuery();
//   const [deleteCourse] = useDeleteCourseMutation();

//   // Blogs
//   const { data: blogsData, isLoading: blogsLoading } = useGetBlogsQuery();
//   const [deleteBlog] = useDeleteBlogMutation();

//   const handleDelete = async (id) => {
//     try {
//       if (deleteType === "course") {
//         await deleteCourse(id).unwrap();
//         toast.success("Course deleted successfully!");
//       } else if (deleteType === "blog") {
//         await deleteBlog(id).unwrap();
//         toast.success("Blog deleted successfully!");
//       }
//       setConfirmDeleteId(null);
//       setDeleteType("");
//     } catch (err) {
//       console.error(err);
//       toast.error(`Failed to delete ${deleteType}`);
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100 mt-16">
//       <Toaster position="top-right" />

//       {/* Sidebar */}
//       <aside
//         className={`bg-gray-100 text-gray-800 w-64 h-screen fixed md:static top-0 left-0 shadow-lg p-5 overflow-y-auto transition-transform duration-300 z-40 ${
//           sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
//         }`}
//       >
//         <h2 className="text-2xl font-bold mb-6 hidden md:block">Admin Panel</h2>
//         <nav className="space-y-3">
//           <button
//             onClick={() => setActiveTab("enrollments")}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//               activeTab === "enrollments" ? "bg-blue-300" : "hover:bg-blue-200"
//             }`}
//           >
//             <FiUsers className="text-xl" /> Enrollments
//           </button>

//           <button
//             onClick={() => setActiveTab("courses")}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//               activeTab === "courses" ? "bg-blue-300" : "hover:bg-blue-200"
//             }`}
//           >
//             <FiBookOpen className="text-xl" /> Courses
//           </button>

//           <button
//             onClick={() => setActiveTab("blogs")}
//             className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//               activeTab === "blogs" ? "bg-blue-300" : "hover:bg-blue-200"
//             }`}
//           >
//             <FiFileText className="text-xl" /> Blogs
//           </button>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 md:ml-0 mt-16 md:mt-0">
//         {/* Enrollments */}
//         {activeTab === "enrollments" && (
//           <>
//             <h1 className="text-2xl font-bold mb-6">Enrollments</h1>
//             {enrollLoading ? (
//               <p>Loading...</p>
//             ) : enrollError ? (
//               <p>Error fetching enrollments</p>
//             ) : (
//               <EnrollmentCards enrollments={enrollments?.enrollments} />
//             )}
//           </>
//         )}

//         {/* Courses */}
//         {activeTab === "courses" && (
//           <div>
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-2xl font-bold">Courses</h1>
//               <button
//                 onClick={() => navigate("/admin/add-course")}
//                 className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//               >
//                 Add New Course
//               </button>
//             </div>

//             {coursesLoading ? (
//               <p>Loading courses...</p>
//             ) : coursesData?.length === 0 ? (
//               <div className="text-gray-500 text-lg">No courses yet.</div>
//             ) : (
//               <table className="w-full table-auto border border-gray-300">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="border px-4 py-2">Title</th>
//                     <th className="border px-4 py-2">Image</th>
//                     <th className="border px-4 py-2">Price</th>
//                     <th className="border px-4 py-2">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {coursesData?.map((course) => (
//                     <tr key={course._id}>
//                       <td className="border px-4 py-2">{course.title}</td>
//                       <td className="border px-4 py-2">
//                         <img
//                           src={course.image}
//                           alt={course.title}
//                           className="w-24 h-16 object-cover rounded"
//                         />
//                       </td>
//                       <td className="border px-4 py-2">{course.price}</td>
//                       <td className="border-b border-r px-4 py-6 flex gap-2 flex-wrap">
//                         <button
//                           onClick={() => navigate(`/admin/add-course/${course._id}`)}
//                           className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//                         >
//                           Update
//                         </button>
//                         <button
//                           onClick={() => {
//                             setConfirmDeleteId(course._id);
//                             setDeleteType("course");
//                           }}
//                           className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//                         >
//                           Delete
//                         </button>
//                         <button
//                           onClick={() => navigate(`/admin/course-content/${course._id}`)}
//                           className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
//                         >
//                           Add Course Content
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         )}

//         {/* Blogs */}
//         {activeTab === "blogs" && (
//           <div>
//             <div className="flex justify-between items-center mb-6">
//               <h1 className="text-2xl font-bold">Blogs</h1>
//               <button
//                 onClick={() => navigate("/admin/blog/create")}
//                 className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//               >
//                 Add New Blog
//               </button>
//             </div>

//             {blogsLoading ? (
//               <p>Loading blogs...</p>
//             ) : blogsData?.blogs?.length === 0 ? (
//               <div className="text-gray-500 text-lg">No blogs yet.</div>
//             ) : (
//               <table className="w-full table-auto border border-gray-300">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="border px-4 py-2">Title</th>
//                     <th className="border px-4 py-2">Author</th>
//                     <th className="border px-4 py-2">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {blogsData?.blogs?.map((blog) => (
//                     <tr key={blog._id}>
//                       <td className="border px-4 py-2">{blog.title}</td>
//                       <td className="border px-4 py-2">{blog.createdBy?.name || "Admin"}</td>
//                       <td className="border-b border-r px-4 py-6 flex gap-2 flex-wrap">
//                         <button
//                           onClick={() => navigate(`/admin/blog/edit/${blog._id}`)}
//                           className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//                         >
//                           Update
//                         </button>
//                         <button
//                           onClick={() => {
//                             setConfirmDeleteId(blog._id);
//                             setDeleteType("blog");
//                           }}
//                           className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         )}

//         {/* Confirm Delete Popup */}
//         {confirmDeleteId && (
//           <div className="fixed top-20 right-5 z-50">
//             <div className="bg-blue-600 text-white p-4 rounded-lg shadow-lg flex flex-col gap-3 w-64">
//               <h3 className="font-bold text-sm">
//                 Are you sure you want to delete this {deleteType}?
//               </h3>
//               <div className="flex justify-end gap-2">
//                 <button
//                   onClick={() => handleDelete(confirmDeleteId)}
//                   className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-xs"
//                 >
//                   Delete
//                 </button>
//                 <button
//                   onClick={() => {
//                     setConfirmDeleteId(null);
//                     setDeleteType("");
//                   }}
//                   className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400 text-xs text-black"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default AdminDashboard;





// import React, { useState } from "react";
// import { FiUsers, FiBookOpen, FiFileText, FiMenu, FiX } from "react-icons/fi";
// import EnrollmentCards from "./EnrollmentCard";
// import { useGetEnrollmentsQuery } from "../../redux/slices/enrollmentApiSlice";
// import { useGetCoursesQuery, useDeleteCourseMutation } from "../../redux/slices/courseApiSlice";
// import { useGetBlogsQuery, useDeleteBlogMutation } from "../../redux/slices/blogApiSlice";
// import { useNavigate } from "react-router-dom";
// import { Toaster, toast } from "react-hot-toast";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("enrollments");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [confirmDeleteId, setConfirmDeleteId] = useState(null);
//   const [deleteType, setDeleteType] = useState(""); // "course" or "blog"

//   const navigate = useNavigate();

//   // Enrollments
//   const { data: enrollments, isLoading: enrollLoading, isError: enrollError } = useGetEnrollmentsQuery();

//   // Courses
//   const { data: coursesData, isLoading: coursesLoading } = useGetCoursesQuery();
//   const [deleteCourse] = useDeleteCourseMutation();

//   // Blogs
//   const { data: blogsData, isLoading: blogsLoading } = useGetBlogsQuery();
//   const [deleteBlog] = useDeleteBlogMutation();

//   const handleDelete = async (id) => {
//     try {
//       if (deleteType === "course") {
//         await deleteCourse(id).unwrap();
//         toast.success("Course deleted successfully!");
//       } else if (deleteType === "blog") {
//         await deleteBlog(id).unwrap();
//         toast.success("Blog deleted successfully!");
//       }
//       setConfirmDeleteId(null);
//       setDeleteType("");
//     } catch (err) {
//       console.error(err);
//       toast.error(`Failed to delete ${deleteType}`);
//     }
//   };

//   return (
//     <div className="overflow-x-hidden ">
//       <Toaster position="top-right" />

//       {/* MOBILE TOGGLE BUTTON */}
//       <div className="fixed top-5 left-5 z-50 md:hidden mt-16">
//         <button
//           onClick={() => setSidebarOpen(!sidebarOpen)}
//           className="p-2 rounded bg-blue-600 text-white"
//         >
//           {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
//         </button>
//       </div>

//       <div className="flex min-h-screen bg-gray-100 mt-16">
//         {/* Sidebar */}
//         <aside
//           className={`bg-gray-100 mt-16 text-gray-800 w-64 h-screen fixed md:static top-0 left-0 shadow-lg p-5 overflow-y-auto transition-transform duration-300 z-40 ${
//             sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
//           }`}
//         >
//           <h2 className="text-2xl font-bold mb-6 hidden md:block">Admin Panel</h2>
//           <nav className="space-y-3">
//             <button
//               onClick={() => setActiveTab("enrollments")}
//               className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//                 activeTab === "enrollments" ? "bg-blue-300" : "hover:bg-blue-200"
//               }`}
//             >
//               <FiUsers className="text-xl" /> Enrollments
//             </button>

//             <button
//               onClick={() => setActiveTab("courses")}
//               className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//                 activeTab === "courses" ? "bg-blue-300" : "hover:bg-blue-200"
//               }`}
//             >
//               <FiBookOpen className="text-xl" /> Courses
//             </button>

//             <button
//               onClick={() => setActiveTab("blogs")}
//               className={`flex items-center gap-3 p-3 w-full rounded-lg transition ${
//                 activeTab === "blogs" ? "bg-blue-300" : "hover:bg-blue-200"
//               }`}
//             >
//               <FiFileText className="text-xl" /> Blogs
//             </button>
//           </nav>
//         </aside>

//         {/* Main Content */}
//         <main className="flex-1 p-4 sm:p-6 md:ml-0 mt-16 md:mt-0">
//           {/* Enrollments */}
//           {activeTab === "enrollments" && (
//             <>
//               <h1 className="text-2xl font-bold mb-6">Enrollments</h1>
//               {enrollLoading ? (
//                 <p>Loading...</p>
//               ) : enrollError ? (
//                 <p>Error fetching enrollments</p>
//               ) : (
//                 <EnrollmentCards enrollments={enrollments?.enrollments} />
//               )}
//             </>
//           )}

//           {/* Courses */}
//           {activeTab === "courses" && (
//             <div>
//               <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
//                 <h1 className="text-2xl font-bold">Courses</h1>
//                 <button
//                   onClick={() => navigate("/admin/add-course")}
//                   className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//                 >
//                   Add New Course
//                 </button>
//               </div>

//               {coursesLoading ? (
//                 <p>Loading courses...</p>
//               ) : coursesData?.length === 0 ? (
//                 <div className="text-gray-500 text-lg">No courses yet.</div>
//               ) : (
//                 <div className="overflow-x-auto">
//                   <table className="w-full min-w-[600px] border border-gray-300">
//                     <thead className="bg-gray-200">
//                       <tr>
//                         <th className="border px-4 py-2">Title</th>
//                         <th className="border px-4 py-2">Image</th>
//                         <th className="border px-4 py-2">Price</th>
//                         <th className="border px-4 py-2">Actions</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {coursesData?.map((course) => (
//                         <tr key={course._id}>
//                           <td className="border px-4 py-2">{course.title}</td>
//                           <td className="border px-4 py-2">
//                             <img
//                               src={course.image}
//                               alt={course.title}
//                               className="w-24 h-16 object-cover rounded"
//                             />
//                           </td>
//                           <td className="border px-4 py-2">{course.price}</td>
//                           <td className="border-b border-r px-2 py-2 flex flex-wrap gap-2">
//                             <button
//                               onClick={() => navigate(`/admin/add-course/${course._id}`)}
//                               className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//                             >
//                               Update
//                             </button>
//                             <button
//                               onClick={() => {
//                                 setConfirmDeleteId(course._id);
//                                 setDeleteType("course");
//                               }}
//                               className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//                             >
//                               Delete
//                             </button>
//                             <button
//                               onClick={() => navigate(`/admin/course-content/${course._id}`)}
//                               className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
//                             >
//                               Add Content
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Blogs */}
//           {activeTab === "blogs" && (
//             <div className="overflow-x-auto">
//               <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
//                 <h1 className="text-2xl font-bold">Blogs</h1>
//                 <button
//                   onClick={() => navigate("/admin/blog/create")}
//                   className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
//                 >
//                   Add New Blog
//                 </button>
//               </div>
//               <table className="w-full min-w-[500px] border border-gray-300">
//                 <thead className="bg-gray-200">
//                   <tr>
//                     <th className="border px-4 py-2">Title</th>
//                     <th className="border px-4 py-2">Author</th>
//                     <th className="border px-4 py-2">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {blogsData?.blogs?.map((blog) => (
//                     <tr key={blog._id}>
//                       <td className="border px-4 py-2">{blog.title}</td>
//                       <td className="border px-4 py-2">{blog.createdBy?.name || "Admin"}</td>
//                       <td className="border-b border-r px-2 py-2 flex flex-wrap gap-2">
//                         <button
//                           onClick={() => navigate(`/admin/blog/edit/${blog._id}`)}
//                           className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//                         >
//                           Update
//                         </button>
//                         <button
//                           onClick={() => {
//                             setConfirmDeleteId(blog._id);
//                             setDeleteType("blog");
//                           }}
//                           className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}

//           {/* Confirm Delete Popup */}
//           {confirmDeleteId && (
//             <div className="fixed top-20 right-5 z-50">
//               <div className="bg-blue-600 text-white p-4 rounded-lg shadow-lg flex flex-col gap-3 w-64">
//                 <h3 className="font-bold text-sm">
//                   Are you sure you want to delete this {deleteType}?
//                 </h3>
//                 <div className="flex justify-end gap-2 flex-wrap">
//                   <button
//                     onClick={() => handleDelete(confirmDeleteId)}
//                     className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-xs"
//                   >
//                     Delete
//                   </button>
//                   <button
//                     onClick={() => {
//                       setConfirmDeleteId(null);
//                       setDeleteType("");
//                     }}
//                     className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400 text-xs text-black"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;









import React, { useState } from "react";
import { FiUsers, FiBookOpen, FiFileText, FiMenu, FiX } from "react-icons/fi";
import EnrollmentCards from "./EnrollmentCard";
import { useGetEnrollmentsQuery } from "../../redux/slices/enrollmentApiSlice";
import { useGetCoursesQuery, useDeleteCourseMutation } from "../../redux/slices/courseApiSlice";
import { useGetBlogsQuery, useDeleteBlogMutation } from "../../redux/slices/blogApiSlice";
import { useNavigate } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("enrollments");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deleteType, setDeleteType] = useState("");

  const navigate = useNavigate();

  // Enrollments
  const { data: enrollments, isLoading: enrollLoading, isError: enrollError } = useGetEnrollmentsQuery();

  // Courses
  const { data: coursesData, isLoading: coursesLoading } = useGetCoursesQuery();
  const [deleteCourse] = useDeleteCourseMutation();

  // Blogs
  const { data: blogsData, isLoading: blogsLoading } = useGetBlogsQuery();
  const [deleteBlog] = useDeleteBlogMutation();

  const handleDelete = async (id) => {
    try {
      if (deleteType === "course") {
        await deleteCourse(id).unwrap();
        toast.success("Course deleted successfully!");
      } else if (deleteType === "blog") {
        await deleteBlog(id).unwrap();
        toast.success("Blog deleted successfully!");
      }
      setConfirmDeleteId(null);
      setDeleteType("");
    } catch (err) {
      console.error(err);
      toast.error(`Failed to delete ${deleteType}`);
    }
  };

  return (
    <div className="overflow-x-hidden">
      <Toaster position="top-right" />

      {/* Mobile menu toggle */}
      <div className="fixed top-5 left-5 z-50 md:hidden mt-16">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded bg-blue-600 text-white"
        >
          {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <div className="flex min-h-screen bg-gray-100 mt-16">
        {/* Sidebar */}
        <aside
          className={`bg-gray-100 mt-16 text-gray-800 w-64 h-screen fixed md:static top-0 left-0 shadow-lg p-5 overflow-y-auto transition-transform duration-300 z-40 
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
        >
          <h2 className="text-2xl font-bold mb-6 hidden md:block">Admin Panel</h2>

          <nav className="space-y-3">
            <button
              onClick={() => setActiveTab("enrollments")}
              className={`flex items-center gap-3 p-3 w-full rounded-lg transition 
              ${activeTab === "enrollments" ? "bg-blue-300" : "hover:bg-blue-200"}`}
            >
              <FiUsers className="text-xl" /> Enrollments
            </button>

            <button
              onClick={() => setActiveTab("courses")}
              className={`flex items-center gap-3 p-3 w-full rounded-lg transition 
              ${activeTab === "courses" ? "bg-blue-300" : "hover:bg-blue-200"}`}
            >
              <FiBookOpen className="text-xl" /> Courses
            </button>

            <button
              onClick={() => setActiveTab("blogs")}
              className={`flex items-center gap-3 p-3 w-full rounded-lg transition 
              ${activeTab === "blogs" ? "bg-blue-300" : "hover:bg-blue-200"}`}
            >
              <FiFileText className="text-xl" /> Blogs
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 md:ml-0 mt-16 md:mt-0">

          {/* ----------------------------- ENROLLMENTS ----------------------------- */}
          {activeTab === "enrollments" && (
            <>
              <h1 className="text-2xl font-bold mb-6">Enrollments</h1>
              {enrollLoading ? (
                <p>Loading...</p>
              ) : enrollError ? (
                <p>Error fetching enrollments</p>
              ) : (
                <EnrollmentCards enrollments={enrollments?.enrollments} />
              )}
            </>
          )}

          {/* ----------------------------- COURSES ----------------------------- */}
          {activeTab === "courses" && (
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h1 className="text-2xl font-bold">Courses</h1>
                <button
                  onClick={() => navigate("/admin/add-course")}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Add New Course
                </button>
              </div>

              {coursesLoading ? (
                <p>Loading courses...</p>
              ) : coursesData?.length === 0 ? (
                <div className="text-gray-500 text-lg">No courses yet.</div>
              ) : (
                <div className="w-full overflow-x-auto">
                  <table className="min-w-full border-collapse text-sm">
                    <thead className="bg-gray-200">
                      <tr>
                        <th className="border px-3 py-2">Title</th>
                        <th className="border px-3 py-2">Image</th>
                        <th className="border px-3 py-2">Price</th>
                        <th className="border px-3 py-2 w-[220px]">Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {coursesData?.map((course) => (
                        <tr key={course._id}>
                          <td className="border px-3 py-2">{course.title}</td>

                          <td className="border px-3 py-2">
                            <img
                              src={course.image}
                              alt={course.title}
                              className="w-20 h-14 object-cover rounded"
                            />
                          </td>

                          <td className="border px-3 py-2">{course.price}</td>

                          <td className="border px-2 py-2">
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() =>
                                  navigate(`/admin/add-course/${course._id}`)
                                }
                                className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                              >
                                Update
                              </button>

                              <button
                                onClick={() => {
                                  setConfirmDeleteId(course._id);
                                  setDeleteType("course");
                                }}
                                className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                              >
                                Delete
                              </button>

                              <button
                                onClick={() =>
                                  navigate(`/admin/course-content/${course._id}`)
                                }
                                className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                              >
                                Content
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ----------------------------- BLOGS ----------------------------- */}
          {activeTab === "blogs" && (
            <div className="w-full overflow-x-auto">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h1 className="text-2xl font-bold">Blogs</h1>

                <button
                  onClick={() => navigate("/admin/blog/create")}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Add New Blog
                </button>
              </div>

              <table className="min-w-full border-collapse text-sm">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="border px-3 py-2">Title</th>
                    <th className="border px-3 py-2">Author</th>
                    <th className="border px-3 py-2 w-[200px]">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {blogsData?.blogs?.map((blog) => (
                    <tr key={blog._id}>
                      <td className="border px-3 py-2">{blog.title}</td>
                      <td className="border px-3 py-2">{blog.createdBy?.name || "Admin"}</td>

                      <td className="border px-2 py-2">
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => navigate(`/admin/blog/edit/${blog._id}`)}
                            className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                          >
                            Update
                          </button>

                          <button
                            onClick={() => {
                              setConfirmDeleteId(blog._id);
                              setDeleteType("blog");
                            }}
                            className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ----------------------------- DELETE POPUP ----------------------------- */}
          {confirmDeleteId && (
            <div className="fixed top-20 right-5 z-50">
              <div className="bg-blue-600 text-white p-4 rounded-lg shadow-lg flex flex-col gap-3 w-64">
                <h3 className="font-bold text-sm">Are you sure you want to delete this {deleteType}?</h3>

                <div className="flex justify-end gap-2 flex-wrap">
                  <button
                    onClick={() => handleDelete(confirmDeleteId)}
                    className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-xs"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => {
                      setConfirmDeleteId(null);
                      setDeleteType("");
                    }}
                    className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400 text-xs text-black"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;

