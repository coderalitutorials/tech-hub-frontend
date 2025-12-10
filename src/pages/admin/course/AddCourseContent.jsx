// import React, { useState } from "react";
// import { useParams } from "react-router-dom";
// import { useGetCourseContentQuery,  useCreateWeekMutation,
//   useUpdateWeekMutation,
//   useDeleteWeekMutation,
//   useAddDayMutation,
//   useUpdateDayMutation,
//   useDeleteDayMutation}  from "../../../redux/slices/courseContentApi";


// const AddCourseContent = () => {
//   const { courseId } = useParams();
//   const { data: contentData, isLoading } = useGetCourseContentQuery(courseId);

//   const [createWeek] = useCreateWeekMutation();
//   const [updateWeek] = useUpdateWeekMutation();
//   const [deleteWeek] = useDeleteWeekMutation();
//   const [addDay] = useAddDayMutation();
//   const [updateDay] = useUpdateDayMutation();
//   const [deleteDay] = useDeleteDayMutation();

//   const [newWeekTitle, setNewWeekTitle] = useState("");

//   const handleAddWeek = async () => {
//     if (!newWeekTitle) return alert("Enter week title");
//     await createWeek({ courseId, weekTitle: newWeekTitle });
//     setNewWeekTitle("");
//   };

//   const handleAddDay = async (weekId) => {
//     const title = prompt("Enter day title:");
//     if (!title) return;
//     await addDay({ courseId, weekId, title });
//   };

//   const handleDeleteWeek = async (weekId) => {
//     if (window.confirm("Delete this week?")) {
//       await deleteWeek({ courseId, weekId });
//     }
//   };

//   const handleDeleteDay = async (weekId, dayId) => {
//     if (window.confirm("Delete this day?")) {
//       await deleteDay({ courseId, weekId, dayId });
//     }
//   };

//   if (isLoading) return <p>Loading course content...</p>;

//   return (
//     <div className="p-6 mt-16">
//       <h1 className="text-2xl font-bold mb-4">Manage Course Content</h1>

//       {/* Add Week */}
//       <div className="mb-6 flex gap-2">
//         <input
//           type="text"
//           placeholder="New Week Title"
//           value={newWeekTitle}
//           onChange={(e) => setNewWeekTitle(e.target.value)}
//           className="border p-2 rounded"
//         />
//         <button onClick={handleAddWeek} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
//           Add Week
//         </button>
//       </div>

//       {/* List Weeks & Days */}
//       {contentData?.weeks?.map((week) => (
//         <div key={week._id} className="border p-4 rounded mb-4">
//           <div className="flex justify-between items-center mb-2">
//             <h2 className="text-xl font-semibold">{week.weekTitle}</h2>
//             <div className="flex gap-2">
//               <button onClick={() => handleDeleteWeek(week._id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">
//                 Delete Week
//               </button>
//               <button onClick={() => {
//                 const newTitle = prompt("Update week title:", week.weekTitle);
//                 if (newTitle) updateWeek({ courseId, weekId: week._id, weekTitle: newTitle });
//               }} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600">
//                 Edit Week
//               </button>
//               <button onClick={() => handleAddDay(week._id)} className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700">
//                 Add Day
//               </button>
//             </div>
//           </div>

//           <ul className="ml-4">
//             {week.days.map((day) => (
//               <li key={day._id} className="flex justify-between mb-1">
//                 <span>{day.dayNumber}. {day.title}</span>
//                 <div className="flex gap-2">
//                   <button onClick={() => {
//                     const newTitle = prompt("Update day title:", day.title);
//                     if (newTitle) updateDay({ courseId, weekId: week._id, dayId: day._id, title: newTitle });
//                   }} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600">Edit</button>
//                   <button onClick={() => handleDeleteDay(week._id, day._id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">Delete</button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default AddCourseContent;




// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import {
//   useGetCourseContentQuery,
//   useUpdateCourseContentMutation,
//   useCreateWeekMutation,
//   useUpdateWeekMutation,
//   useDeleteWeekMutation,
//   useAddDayMutation,
//   useUpdateDayMutation,
//   useDeleteDayMutation,
// } from "../../../redux/slices/courseContentApi";

// const AddCourseContent = () => {
//   const { courseId } = useParams();
//   const { data: contentData, isLoading } = useGetCourseContentQuery(courseId);

//   const [updateCourseContent] = useUpdateCourseContentMutation();
//   const [createWeek] = useCreateWeekMutation();
//   const [updateWeek] = useUpdateWeekMutation();
//   const [deleteWeek] = useDeleteWeekMutation();
//   const [addDay] = useAddDayMutation();
//   const [updateDay] = useUpdateDayMutation();
//   const [deleteDay] = useDeleteDayMutation();

//   const [trainerName, setTrainerName] = useState("");
//   const [courseTitle, setCourseTitle] = useState("");
//   const [newWeekTitle, setNewWeekTitle] = useState("");

//   useEffect(() => {
//     if (contentData) {
//       setTrainerName(contentData.trainerName || "");
//       setCourseTitle(contentData.courseTitle || "");
//     }
//   }, [contentData]);

//   const handleUpdateCourseInfo = async () => {
//     await updateCourseContent({ courseId, trainerName, courseTitle });
//     alert("Course info updated successfully!");
//   };

//   const handleAddWeek = async () => {
//     if (!newWeekTitle) return alert("Enter week title");
//     await createWeek({ courseId, weekTitle: newWeekTitle });
//     setNewWeekTitle("");
//   };

//   const handleAddDay = async (weekId) => {
//     const title = prompt("Enter day title:");
//     if (!title) return;
//     await addDay({ courseId, weekId, title });
//   };

//   const handleDeleteWeek = async (weekId) => {
//     if (window.confirm("Delete this week?")) {
//       await deleteWeek({ courseId, weekId });
//     }
//   };

//   const handleDeleteDay = async (weekId, dayId) => {
//     if (window.confirm("Delete this day?")) {
//       await deleteDay({ courseId, weekId, dayId });
//     }
//   };

//   if (isLoading) return <p>Loading course content...</p>;

//   return (
//     <div className="p-6 mt-16">
//       <h1 className="text-2xl font-bold mb-4">Manage Course Content</h1>

//       {/* Course Info */}
//       <div className="mb-6 p-4 border rounded bg-gray-50">
//         <h2 className="text-xl font-semibold mb-2">Course Info</h2>
//         <div className="flex flex-col md:flex-row gap-4 mb-4">
//           <input
//             type="text"
//             placeholder="Course Title"
//             value={courseTitle}
//             onChange={(e) => setCourseTitle(e.target.value)}
//             className="border p-2 rounded flex-1"
//           />
//           <input
//             type="text"
//             placeholder="Trainer Name"
//             value={trainerName}
//             onChange={(e) => setTrainerName(e.target.value)}
//             className="border p-2 rounded flex-1"
//           />
//         </div>
//         <button
//           onClick={handleUpdateCourseInfo}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Update Course Info
//         </button>
//       </div>

//       {/* Add Week */}
//       <div className="mb-6 flex gap-2">
//         <input
//           type="text"
//           placeholder="New Week Title"
//           value={newWeekTitle}
//           onChange={(e) => setNewWeekTitle(e.target.value)}
//           className="border p-2 rounded flex-1"
//         />
//         <button
//           onClick={handleAddWeek}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Add Week
//         </button>
//       </div>

//       {/* List Weeks & Days */}
//       {contentData?.weeks?.map((week) => (
//         <div key={week._id} className="border p-4 rounded mb-4 bg-white">
//           <div className="flex justify-between items-center mb-2">
//             <h2 className="text-xl font-semibold">{week.weekTitle}</h2>
//             <div className="flex gap-2">
//               <button
//                 onClick={() => handleDeleteWeek(week._id)}
//                 className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//               >
//                 Delete Week
//               </button>
//               <button
//                 onClick={() => {
//                   const newTitle = prompt("Update week title:", week.weekTitle);
//                   if (newTitle)
//                     updateWeek({ courseId, weekId: week._id, weekTitle: newTitle });
//                 }}
//                 className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//               >
//                 Edit Week
//               </button>
//               <button
//                 onClick={() => handleAddDay(week._id)}
//                 className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
//               >
//                 Add Day
//               </button>
//             </div>
//           </div>

//           <ul className="ml-4">
//             {week.days.map((day) => (
//               <li key={day._id} className="flex justify-between mb-1">
//                 <span>
//                   {day.dayNumber}. {day.title}{" "}
//                   {day.description && `- ${day.description}`}
//                 </span>
//                 <div className="flex gap-2">
//                   <button
//                     onClick={() => {
//                       const newTitle = prompt("Update day title:", day.title);
//                       if (newTitle)
//                         updateDay({
//                           courseId,
//                           weekId: week._id,
//                           dayId: day._id,
//                           title: newTitle,
//                         });
//                     }}
//                     className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => handleDeleteDay(week._id, day._id)}
//                     className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default AddCourseContent;












// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import {
//   useGetCourseContentQuery,
//   useCreateWeekMutation,
//   useUpdateWeekMutation,
//   useDeleteWeekMutation,
//   useAddDayMutation,
//   useUpdateDayMutation,
//   useDeleteDayMutation,
// } from "../../../redux/slices/courseContentApi";

// const AddCourseContent = () => {
//   const { courseId } = useParams();
//   const { data: contentData, isLoading } = useGetCourseContentQuery(courseId);

//   const [createWeek] = useCreateWeekMutation();
//   const [updateWeek] = useUpdateWeekMutation();
//   const [deleteWeek] = useDeleteWeekMutation();
//   const [addDay] = useAddDayMutation();
//   const [updateDay] = useUpdateDayMutation();
//   const [deleteDay] = useDeleteDayMutation();

//   const [trainerName, setTrainerName] = useState("");
//   const [courseTitle, setCourseTitle] = useState("");
//   const [newWeekTitle, setNewWeekTitle] = useState("");

//   useEffect(() => {
//     if (contentData) {
//       setTrainerName(contentData.trainerName || "");
//       setCourseTitle(contentData.courseTitle || "");
//     }
//   }, [contentData]);

//   const handleUpdateCourseInfo = async () => {
//     try {
//       const res = await fetch(`http://localhost:5000/api/courses/content/${courseId}`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
//         },
//         body: JSON.stringify({ trainerName, courseTitle }),
//       });
//       if (!res.ok) throw new Error("Failed to update course info");
//       alert("Course info updated successfully!");
//     } catch (err) {
//       alert(err.message);
//     }
//   };

//   const handleAddWeek = async () => {
//     if (!newWeekTitle) return alert("Enter week title");
//     await createWeek({ courseId, weekTitle: newWeekTitle });
//     setNewWeekTitle("");
//   };

//   const handleAddDay = async (weekId) => {
//     const title = prompt("Enter day title:");
//     if (!title) return;

//     const description = prompt("Enter day description (optional):") || "";

//     await addDay({ courseId, weekId, title, description });
//   };

//   const handleEditDay = async (weekId, day) => {
//     const newTitle = prompt("Update day title:", day.title);
//     if (newTitle === null) return;

//     const newDescription = prompt("Update day description:", day.description) || "";

//     await updateDay({
//       courseId,
//       weekId,
//       dayId: day._id,
//       title: newTitle,
//       description: newDescription,
//     });
//   };

//   const handleDeleteWeek = async (weekId) => {
//     if (window.confirm("Delete this week?")) {
//       await deleteWeek({ courseId, weekId });
//     }
//   };

//   const handleDeleteDay = async (weekId, dayId) => {
//     if (window.confirm("Delete this day?")) {
//       await deleteDay({ courseId, weekId, dayId });
//     }
//   };

//   if (isLoading) return <p>Loading course content...</p>;

//   return (
//     <div className="p-6 mt-16">
//       <h1 className="text-2xl font-bold mb-4">Manage Course Content</h1>

//       {/* Course Info */}
//       <div className="mb-6 p-4 border rounded bg-gray-50">
//         <h2 className="text-xl font-semibold mb-2">Course Info</h2>
//         <div className="flex flex-col md:flex-row gap-4 mb-4">
//           <input
//             type="text"
//             placeholder="Course Title"
//             value={courseTitle}
//             onChange={(e) => setCourseTitle(e.target.value)}
//             className="border p-2 rounded flex-1"
//           />
//           <input
//             type="text"
//             placeholder="Trainer Name"
//             value={trainerName}
//             onChange={(e) => setTrainerName(e.target.value)}
//             className="border p-2 rounded flex-1"
//           />
//         </div>
//         <button
//           onClick={handleUpdateCourseInfo}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Update Course Info
//         </button>
//       </div>

//       {/* Add Week */}
//       <div className="mb-6 flex gap-2">
//         <input
//           type="text"
//           placeholder="New Week Title"
//           value={newWeekTitle}
//           onChange={(e) => setNewWeekTitle(e.target.value)}
//           className="border p-2 rounded flex-1"
//         />
//         <button
//           onClick={handleAddWeek}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Add Week
//         </button>
//       </div>

//       {/* List Weeks & Days */}
//       {contentData?.weeks?.map((week) => (
//         <div key={week._id} className="border p-4 rounded mb-4 bg-white">
//           <div className="flex justify-between items-center mb-2">
//             <h2 className="text-xl font-semibold">{week.weekTitle}</h2>
//             <div className="flex gap-2">
//               <button
//                 onClick={() => handleDeleteWeek(week._id)}
//                 className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//               >
//                 Delete Week
//               </button>
//               <button
//                 onClick={() => {
//                   const newTitle = prompt("Update week title:", week.weekTitle);
//                   if (newTitle)
//                     updateWeek({ courseId, weekId: week._id, weekTitle: newTitle });
//                 }}
//                 className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//               >
//                 Edit Week
//               </button>
//               <button
//                 onClick={() => handleAddDay(week._id)}
//                 className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
//               >
//                 Add Day
//               </button>
//             </div>
//           </div>

//           <ul className="ml-4">
//             {week.days.map((day) => (
//               <li key={day._id} className="flex justify-between mb-1">
//                 <span>
//                   {day.dayNumber}. {day.title}{" "}
//                   {day.description && `- ${day.description}`}
//                 </span>
//                 <div className="flex gap-2">
//                   <button
//                     onClick={() => handleEditDay(week._id, day)}
//                     className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => handleDeleteDay(week._id, day._id)}
//                     className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default AddCourseContent;













// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import {
//   useGetCourseContentQuery,
//   useCreateWeekMutation,
//   useUpdateWeekMutation,
//   useDeleteWeekMutation,
//   useAddDayMutation,
//   useUpdateDayMutation,
//   useDeleteDayMutation,
// } from "../../../redux/slices/courseContentApi";
// import toast from "react-hot-toast";

// // ================= MODAL COMPONENT ===================
// const Modal = ({ isOpen, title, children, onClose }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center 
//       bg-black/20 backdrop-blur-sm">
//       <div className="bg-white w-full max-w-md rounded shadow-lg p-6">
//         <h2 className="text-xl font-semibold mb-4">{title}</h2>
//         {children}

//         <button
//           className="mt-4 bg-gray-300 px-3 py-2 rounded"
//           onClick={onClose}
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   );
// };

// // ================= CONFIRM MODAL ===================
// const ConfirmModal = ({ open, message, onConfirm, onCancel }) => {
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center 
//       bg-black/20 backdrop-blur-sm">
//       <div className="bg-white p-6 rounded shadow-md max-w-sm w-full">
//         <p className="text-lg">{message}</p>

//         <div className="flex justify-end gap-3 mt-4">
//           <button className="px-3 py-2 bg-gray-300 rounded" onClick={onCancel}>
//             Cancel
//           </button>
//           <button
//             className="px-3 py-2 bg-red-600 text-white rounded"
//             onClick={onConfirm}
//           >
//             Delete
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // =========================================================
// //                 MAIN COMPONENT
// // =========================================================

// const AddCourseContent = () => {
//   const { courseId } = useParams();
//   const { data: contentData, isLoading } = useGetCourseContentQuery(courseId);

//   const [createWeek] = useCreateWeekMutation();
//   const [updateWeek] = useUpdateWeekMutation();
//   const [deleteWeek] = useDeleteWeekMutation();
//   const [addDay] = useAddDayMutation();
//   const [updateDay] = useUpdateDayMutation();
//   const [deleteDay] = useDeleteDayMutation();

//   const [trainerName, setTrainerName] = useState("");
//   const [courseTitle, setCourseTitle] = useState("");
//   const [newWeekTitle, setNewWeekTitle] = useState("");

//   const [dayModalOpen, setDayModalOpen] = useState(false);
//   const [editDayModalOpen, setEditDayModalOpen] = useState(false);
//   const [confirmModal, setConfirmModal] = useState({
//     open: false,
//     type: "",
//     weekId: null,
//     dayId: null,
//   });

//   const [selectedWeekId, setSelectedWeekId] = useState(null);
//   const [dayTitle, setDayTitle] = useState("");
//   const [dayDescription, setDayDescription] = useState("");

//   const [editDayId, setEditDayId] = useState(null);

//   useEffect(() => {
//     if (contentData) {
//       setTrainerName(contentData.trainerName || "");
//       setCourseTitle(contentData.courseTitle || "");
//     }
//   }, [contentData]);

//   const handleUpdateCourseInfo = async () => {
//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/courses/content/${courseId}`,
//         {
//           method: "PATCH",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
//           },
//           body: JSON.stringify({ trainerName, courseTitle }),
//         }
//       );

//       if (!res.ok) throw new Error("Failed to update course");

//       toast.success("Course info updated!");
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   const handleAddWeek = async () => {
//     if (!newWeekTitle) return toast.error("Enter week title");

//     await createWeek({ courseId, weekTitle: newWeekTitle });
//     setNewWeekTitle("");

//     toast.success("Week added!");
//   };

//   const openAddDayModal = (weekId) => {
//     setSelectedWeekId(weekId);
//     setDayTitle("");
//     setDayDescription("");
//     setDayModalOpen(true);
//   };

//   const handleDaySubmit = async () => {
//     if (!dayTitle) return toast.error("Enter title");

//     await addDay({
//       courseId,
//       weekId: selectedWeekId,
//       title: dayTitle,
//       description: dayDescription,
//     });

//     toast.success("Day added!");
//     setDayModalOpen(false);
//   };

//   const openEditDayModal = (weekId, day) => {
//     setSelectedWeekId(weekId);
//     setEditDayId(day._id);
//     setDayTitle(day.title);
//     setDayDescription(day.description || "");
//     setEditDayModalOpen(true);
//   };

//   const handleUpdateDaySubmit = async () => {
//     await updateDay({
//       courseId,
//       weekId: selectedWeekId,
//       dayId: editDayId,
//       title: dayTitle,
//       description: dayDescription,
//     });

//     toast.success("Day updated!");
//     setEditDayModalOpen(false);
//   };

//   const confirmDeleteWeek = (weekId) => {
//     setConfirmModal({
//       open: true,
//       type: "week",
//       weekId,
//       dayId: null,
//     });
//   };

//   const confirmDeleteDay = (weekId, dayId) => {
//     setConfirmModal({
//       open: true,
//       type: "day",
//       weekId,
//       dayId,
//     });
//   };

//   const handleConfirmDelete = async () => {
//     if (confirmModal.type === "week") {
//       await deleteWeek({ courseId, weekId: confirmModal.weekId });
//       toast.success("Week deleted!");
//     } else {
//       await deleteDay({
//         courseId,
//         weekId: confirmModal.weekId,
//         dayId: confirmModal.dayId,
//       });
//       toast.success("Day deleted!");
//     }

//     setConfirmModal({ open: false });
//   };

//   if (isLoading) return <p>Loading course content…</p>;

//   return (
//     <div className="p-6 mt-16">
//       <h1 className="text-2xl font-bold mb-4">Manage Course Content</h1>

//       {/* ===== COURSE INFO ===== */}
//       <div className="mb-6 p-4 border rounded bg-gray-50">
//         <h2 className="text-xl font-semibold mb-2">Course Info</h2>
//         <div className="flex flex-col md:flex-row gap-4 mb-4">
//           <input
//             className="border p-2 rounded flex-1"
//             placeholder="Course Title"
//             value={courseTitle}
//             onChange={(e) => setCourseTitle(e.target.value)}
//           />
//           <input
//             className="border p-2 rounded flex-1"
//             placeholder="Trainer Name"
//             value={trainerName}
//             onChange={(e) => setTrainerName(e.target.value)}
//           />
//         </div>

//         <button
//           onClick={handleUpdateCourseInfo}
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//         >
//           Update Course Info
//         </button>
//       </div>

//       {/* ===== ADD WEEK ===== */}
//       <div className="mb-6 flex gap-2">
//         <input
//           className="border p-2 rounded flex-1"
//           placeholder="New Week Title"
//           value={newWeekTitle}
//           onChange={(e) => setNewWeekTitle(e.target.value)}
//         />

//         <button
//           onClick={handleAddWeek}
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//         >
//           Add Week
//         </button>
//       </div>

//       {/* ===== LIST WEEKS ===== */}
//       {contentData?.weeks?.map((week) => (
//         <div key={week._id} className="border p-4 rounded mb-4 bg-white">
//           <div className="flex justify-between items-center mb-2">
//             <h2 className="text-xl font-semibold">{week.weekTitle}</h2>

//             <div className="flex gap-2">
//               <button
//                 className="bg-red-600 text-white px-2 py-1 rounded"
//                 onClick={() => confirmDeleteWeek(week._id)}
//               >
//                 Delete
//               </button>

//               <button
//                 className="bg-yellow-500 text-white px-2 py-1 rounded"
//                 onClick={() => {
//                   const newTitle = prompt(
//                     "Enter new week title:",
//                     week.weekTitle
//                   );
//                   if (newTitle) {
//                     updateWeek({
//                       courseId,
//                       weekId: week._id,
//                       weekTitle: newTitle,
//                     });
//                     toast.success("Week updated!");
//                   }
//                 }}
//               >
//                 Edit
//               </button>

//               <button
//                 className="bg-green-600 text-white px-2 py-1 rounded"
//                 onClick={() => openAddDayModal(week._id)}
//               >
//                 Add Day
//               </button>
//             </div>
//           </div>

//           <ul className="ml-4">
//             {week.days.map((day) => (
//               <li key={day._id} className="flex justify-between mb-1">
//                 <span>
//                   {day.dayNumber}. {day.title}{" "}
//                   {day.description && `- ${day.description}`}
//                 </span>

//                 <div className="flex gap-2">
//                   <button
//                     className="bg-yellow-500 text-white px-2 py-1 rounded"
//                     onClick={() => openEditDayModal(week._id, day)}
//                   >
//                     Edit
//                   </button>

//                   <button
//                     className="bg-red-600 text-white px-2 py-1 rounded"
//                     onClick={() => confirmDeleteDay(week._id, day._id)}
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       ))}

//       {/* =================== ADD DAY MODAL =================== */}
//       <Modal
//         isOpen={dayModalOpen}
//         onClose={() => setDayModalOpen(false)}
//         title="Add New Day"
//       >
//         <input
//           className="border p-2 w-full rounded mb-3"
//           placeholder="Day Title"
//           value={dayTitle}
//           onChange={(e) => setDayTitle(e.target.value)}
//         />

//         <textarea
//           className="border p-2 w-full rounded mb-3"
//           placeholder="Description (optional)"
//           value={dayDescription}
//           onChange={(e) => setDayDescription(e.target.value)}
//         />

//         <button
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//           onClick={handleDaySubmit}
//         >
//           Add Day
//         </button>
//       </Modal>

//       {/* =================== EDIT DAY MODAL =================== */}
//       <Modal
//         isOpen={editDayModalOpen}
//         onClose={() => setEditDayModalOpen(false)}
//         title="Edit Day"
//       >
//         <input
//           className="border p-2 w-full rounded mb-3"
//           placeholder="Day Title"
//           value={dayTitle}
//           onChange={(e) => setDayTitle(e.target.value)}
//         />

//         <textarea
//           className="border p-2 w-full rounded mb-3"
//           placeholder="Description (optional)"
//           value={dayDescription}
//           onChange={(e) => setDayDescription(e.target.value)}
//         />

//         <button
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//           onClick={handleUpdateDaySubmit}
//         >
//           Update Day
//         </button>
//       </Modal>

//       {/* =================== CONFIRM DELETE MODAL =================== */}
//       <ConfirmModal
//         open={confirmModal.open}
//         message="Are you sure you want to delete?"
//         onConfirm={handleConfirmDelete}
//         onCancel={() => setConfirmModal({ open: false })}
//       />
//     </div>
//   );
// };

// export default AddCourseContent;











import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  useGetCourseContentQuery,
  useCreateWeekMutation,
  useUpdateWeekMutation,
  useDeleteWeekMutation,
  useAddDayMutation,
  useUpdateDayMutation,
  useDeleteDayMutation,
} from "../../../redux/slices/courseContentApi";
import toast from "react-hot-toast";

// ================= MODAL COMPONENT ===================
const Modal = ({ isOpen, title, children, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4">{title}</h2>

        {children}

        <button
          className="mt-4 bg-gray-300 px-3 py-2 rounded"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};

// ================= CONFIRM MODAL ===================
const ConfirmModal = ({ open, message, onConfirm, onCancel }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="bg-white p-6 rounded shadow-md max-w-sm w-full">
        <p className="text-lg">{message}</p>

        <div className="flex justify-end gap-3 mt-4">
          <button className="px-3 py-2 bg-gray-300 rounded" onClick={onCancel}>
            Cancel
          </button>
          <button
            className="px-3 py-2 bg-red-600 text-white rounded"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

// =========================================================
//                 MAIN COMPONENT
// =========================================================

const AddCourseContent = () => {
  const { courseId } = useParams();
  const { data: contentData, isLoading } = useGetCourseContentQuery(courseId);

  const [createWeek] = useCreateWeekMutation();
  const [updateWeek] = useUpdateWeekMutation();
  const [deleteWeek] = useDeleteWeekMutation();
  const [addDay] = useAddDayMutation();
  const [updateDay] = useUpdateDayMutation();
  const [deleteDay] = useDeleteDayMutation();

  const [trainerName, setTrainerName] = useState("");
  const [courseTitle, setCourseTitle] = useState("");
  const [newWeekTitle, setNewWeekTitle] = useState("");

  const [dayModalOpen, setDayModalOpen] = useState(false);
  const [editDayModalOpen, setEditDayModalOpen] = useState(false);

  const [editWeekModalOpen, setEditWeekModalOpen] = useState(false);
  const [editWeekTitle, setEditWeekTitle] = useState("");
  const [editWeekId, setEditWeekId] = useState(null);

  const [confirmModal, setConfirmModal] = useState({
    open: false,
    type: "",
    weekId: null,
    dayId: null,
  });

  const [selectedWeekId, setSelectedWeekId] = useState(null);
  const [dayTitle, setDayTitle] = useState("");
  const [dayDescription, setDayDescription] = useState("");

  const [editDayId, setEditDayId] = useState(null);

  useEffect(() => {
    if (contentData) {
      setTrainerName(contentData.trainerName || "");
      setCourseTitle(contentData.courseTitle || "");
    }
  }, [contentData]);

  const handleUpdateCourseInfo = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/courses/content/${courseId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
          body: JSON.stringify({ trainerName, courseTitle }),
        }
      );

      if (!res.ok) throw new Error("Failed to update course");

      toast.success("Course info updated!");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleAddWeek = async () => {
    if (!newWeekTitle) return toast.error("Enter week title");

    await createWeek({ courseId, weekTitle: newWeekTitle });
    setNewWeekTitle("");

    toast.success("Week added!");
  };

  const handleUpdateWeek = async () => {
    if (!editWeekTitle) return toast.error("Enter week title");

    await updateWeek({
      courseId,
      weekId: editWeekId,
      weekTitle: editWeekTitle,
    });

    toast.success("Week updated!");
    setEditWeekModalOpen(false);
  };

  const openAddDayModal = (weekId) => {
    setSelectedWeekId(weekId);
    setDayTitle("");
    setDayDescription("");
    setDayModalOpen(true);
  };

  const handleDaySubmit = async () => {
    if (!dayTitle) return toast.error("Enter title");

    await addDay({
      courseId,
      weekId: selectedWeekId,
      title: dayTitle,
      description: dayDescription,
    });

    toast.success("Day added!");
    setDayModalOpen(false);
  };

  const openEditDayModal = (weekId, day) => {
    setSelectedWeekId(weekId);
    setEditDayId(day._id);
    setDayTitle(day.title);
    setDayDescription(day.description || "");
    setEditDayModalOpen(true);
  };

  const handleUpdateDaySubmit = async () => {
    await updateDay({
      courseId,
      weekId: selectedWeekId,
      dayId: editDayId,
      title: dayTitle,
      description: dayDescription,
    });

    toast.success("Day updated!");
    setEditDayModalOpen(false);
  };

  const confirmDeleteWeek = (weekId) => {
    setConfirmModal({
      open: true,
      type: "week",
      weekId,
      dayId: null,
    });
  };

  const confirmDeleteDay = (weekId, dayId) => {
    setConfirmModal({
      open: true,
      type: "day",
      weekId,
      dayId,
    });
  };

  const handleConfirmDelete = async () => {
    if (confirmModal.type === "week") {
      await deleteWeek({ courseId, weekId: confirmModal.weekId });
      toast.success("Week deleted!");
    } else {
      await deleteDay({
        courseId,
        weekId: confirmModal.weekId,
        dayId: confirmModal.dayId,
      });
      toast.success("Day deleted!");
    }

    setConfirmModal({ open: false });
  };

  if (isLoading) return <p>Loading course content…</p>;

  return (
    <div className="p-6 mt-16">
      <h1 className="text-2xl font-bold mb-4">Manage Course Content</h1>

      <div className="mb-6 p-4 border rounded bg-gray-50">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <input
            className="border p-2 rounded flex-1"
            placeholder="Course Title"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
          />
          <input
            className="border p-2 rounded flex-1"
            placeholder="Trainer Name"
            value={trainerName}
            onChange={(e) => setTrainerName(e.target.value)}
          />
        </div>

        <button
          onClick={handleUpdateCourseInfo}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Update Course Info
        </button>
      </div>

      <div className="mb-6 flex gap-2">
        <input
          className="border p-2 rounded flex-1"
          placeholder="New Week Title"
          value={newWeekTitle}
          onChange={(e) => setNewWeekTitle(e.target.value)}
        />

        <button
          onClick={handleAddWeek}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Week
        </button>
      </div>

      {contentData?.weeks?.map((week) => (
        <div key={week._id} className="border p-4 rounded mb-4 bg-white">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-semibold">{week.weekTitle}</h2>

            <div className="flex gap-2">
              <button
                className="bg-red-600 text-white px-2 py-1 rounded"
                onClick={() => confirmDeleteWeek(week._id)}
              >
                Delete
              </button>

              <button
                className="bg-yellow-500 text-white px-2 py-1 rounded"
                onClick={() => {
                  setEditWeekId(week._id);
                  setEditWeekTitle(week.weekTitle);
                  setEditWeekModalOpen(true);
                }}
              >
                Edit
              </button>

              <button
                className="bg-green-600 text-white px-2 py-1 rounded"
                onClick={() => openAddDayModal(week._id)}
              >
                Add Day
              </button>
            </div>
          </div>

          <ul className="ml-4">
            {week.days.map((day) => (
              <li key={day._id} className="flex justify-between mb-1">
                <span>
                  {day.dayNumber}. {day.title}{" "}
                  {day.description && `- ${day.description}`}
                </span>

                <div className="flex gap-2">
                  <button
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                    onClick={() => openEditDayModal(week._id, day)}
                  >
                    Edit
                  </button>

                  <button
                    className="bg-red-600 text-white px-2 py-1 rounded"
                    onClick={() => confirmDeleteDay(week._id, day._id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <Modal
        isOpen={editWeekModalOpen}
        onClose={() => setEditWeekModalOpen(false)}
        title="Edit Week Title"
      >
        <input
          className="border p-2 w-full rounded mb-3"
          placeholder="Week Title"
          value={editWeekTitle}
          onChange={(e) => setEditWeekTitle(e.target.value)}
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={handleUpdateWeek}
        >
          Update Week
        </button>
      </Modal>

      <Modal
        isOpen={dayModalOpen}
        onClose={() => setDayModalOpen(false)}
        title="Add New Day"
      >
        <input
          className="border p-2 w-full rounded mb-3"
          placeholder="Day Title"
          value={dayTitle}
          onChange={(e) => setDayTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full rounded mb-3"
          placeholder="Description (optional)"
          value={dayDescription}
          onChange={(e) => setDayDescription(e.target.value)}
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={handleDaySubmit}
        >
          Add Day
        </button>
      </Modal>

      <Modal
        isOpen={editDayModalOpen}
        onClose={() => setEditDayModalOpen(false)}
        title="Edit Day"
      >
        <input
          className="border p-2 w-full rounded mb-3"
          placeholder="Day Title"
          value={dayTitle}
          onChange={(e) => setDayTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full rounded mb-3"
          placeholder="Description (optional)"
          value={dayDescription}
          onChange={(e) => setDayDescription(e.target.value)}
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={handleUpdateDaySubmit}
        >
          Update Day
        </button>
      </Modal>

      <ConfirmModal
        open={confirmModal.open}
        message="Are you sure you want to delete?"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmModal({ open: false })}
      />
    </div>
  );
};

export default AddCourseContent;
