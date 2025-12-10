// // src/pages/admin/courses/AddCourse.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const AddCourse = () => {
//   const navigate = useNavigate();
//   const [courseData, setCourseData] = useState({
//     title: "",
//     image: null, // File
//     price: "",
//     rating: 0,
//     published: true,
//   });

//   const [imagePreview, setImagePreview] = useState(null);

//   const handleChange = (e) => {
//     const { name, value, type, checked, files } = e.target;

//     if (name === "image" && files && files[0]) {
//       setCourseData((prev) => ({ ...prev, image: files[0] }));
//       setImagePreview(URL.createObjectURL(files[0])); // show preview
//     } else {
//       setCourseData((prev) => ({
//         ...prev,
//         [name]: type === "checkbox" ? checked : value,
//       }));
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // FormData for file upload
//     const formData = new FormData();
//     formData.append("title", courseData.title);
//     formData.append("price", courseData.price);
//     formData.append("rating", courseData.rating);
//     formData.append("published", courseData.published);
//     formData.append("image", courseData.image);

//     // TODO: Send formData to backend
//     console.log("Submitting Course:", courseData);
//     alert("Course added successfully!");

//     navigate("/admin");
//   };

//   return (
//     <div className="max-w-3xl mx-auto mt-16 p-6 bg-white rounded-lg shadow-lg">
//       <h1 className="text-2xl font-bold mb-6">Add New Course</h1>

//       <form onSubmit={handleSubmit} className="space-y-5">

//         {/* Course Title */}
//         <div>
//           <label className="block mb-1 font-medium">Course Title</label>
//           <input
//             type="text"
//             name="title"
//             value={courseData.title}
//             onChange={handleChange}
//             placeholder="Enter course title"
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//             required
//           />
//         </div>

//         {/* Image Upload */}
//         <div>
//           <label className="block mb-1 font-medium">Course Image</label>
//           <input
//             type="file"
//             name="image"
//             accept="image/*"
//             onChange={handleChange}
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//             required
//           />
//           {imagePreview && (
//             <img
//               src={imagePreview}
//               alt="Preview"
//               className="mt-3 w-48 h-32 object-cover rounded border"
//             />
//           )}
//         </div>

//         {/* Price */}
//         <div>
//           <label className="block mb-1 font-medium">Price</label>
//           <input
//             type="text"
//             name="price"
//             value={courseData.price}
//             onChange={handleChange}
//             placeholder="Free or amount"
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//             required
//           />
//         </div>

//         {/* Rating */}
//         <div>
//           <label className="block mb-1 font-medium">Rating</label>
//           <input
//             type="number"
//             name="rating"
//             value={courseData.rating}
//             onChange={handleChange}
//             min={0}
//             max={5}
//             step={0.1}
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//           />
//         </div>

//         {/* Published */}
//         <div className="flex items-center gap-2">
//           <input
//             type="checkbox"
//             name="published"
//             checked={courseData.published}
//             onChange={handleChange}
//             className="h-4 w-4"
//           />
//           <label className="font-medium">Published</label>
//         </div>

//         {/* Submit Button */}
//         <div className="flex justify-end">
//           <button
//             type="submit"
//             className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
//           >
//             Add Course
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddCourse;





// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useCreateCourseMutation } from "../../../redux/slices/courseApiSlice";

// const AddCourse = () => {
//   const navigate = useNavigate();
//   const [courseData, setCourseData] = useState({
//     title: "",
//     image: null,
//     price: "",
//     rating: 0,
//     published: true,
//   });
//   const [imagePreview, setImagePreview] = useState(null);
//   const [createCourse, { isLoading }] = useCreateCourseMutation();

//   const handleChange = (e) => {
//     const { name, value, type, checked, files } = e.target;
//     if (name === "image" && files && files[0]) {
//       setCourseData((prev) => ({ ...prev, image: files[0] }));
//       setImagePreview(URL.createObjectURL(files[0]));
//     } else {
//       setCourseData((prev) => ({
//         ...prev,
//         [name]: type === "checkbox" ? checked : value,
//       }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append("title", courseData.title);
//     formData.append("price", courseData.price);
//     formData.append("rating", courseData.rating);
//     formData.append("published", courseData.published);
//     formData.append("image", courseData.image);

//     try {
//       await createCourse(formData).unwrap();
//       alert("Course added successfully!");
//       navigate("/admin");
//     } catch (error) {
//       console.error(error);
//       alert("Failed to add course.");
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto mt-16 p-6 bg-white rounded-lg shadow-lg">
//       <h1 className="text-2xl font-bold mb-6">Add New Course</h1>
//       <form onSubmit={handleSubmit} className="space-y-5">
//         <div>
//           <label className="block mb-1 font-medium">Course Title</label>
//           <input
//             type="text"
//             name="title"
//             value={courseData.title}
//             onChange={handleChange}
//             placeholder="Enter course title"
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//             required
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium">Course Image</label>
//           <input
//             type="file"
//             name="image"
//             accept="image/*"
//             onChange={handleChange}
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//             required
//           />
//           {imagePreview && (
//             <img
//               src={imagePreview}
//               alt="Preview"
//               className="mt-3 w-48 h-32 object-cover rounded border"
//             />
//           )}
//         </div>
//         <div>
//           <label className="block mb-1 font-medium">Price</label>
//           <input
//             type="text"
//             name="price"
//             value={courseData.price}
//             onChange={handleChange}
//             placeholder="Free or amount"
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//             required
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium">Rating</label>
//           <input
//             type="number"
//             name="rating"
//             value={courseData.rating}
//             onChange={handleChange}
//             min={0}
//             max={5}
//             step={0.1}
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//           />
//         </div>
//         <div className="flex items-center gap-2">
//           <input
//             type="checkbox"
//             name="published"
//             checked={courseData.published}
//             onChange={handleChange}
//             className="h-4 w-4"
//           />
//           <label className="font-medium">Published</label>
//         </div>
//         <div className="flex justify-end">
//           <button
//             type="submit"
//             disabled={isLoading}
//             className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
//           >
//             {isLoading ? "Adding..." : "Add Course"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddCourse;





// import React, { useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import {
//   useCreateCourseMutation,
//   useUpdateCourseMutation,
//   useGetCoursesQuery,
// } from "../../../redux/slices/courseApiSlice";

// import { Toaster, toast } from "react-hot-toast";

// const AddCourse = () => {
//   const navigate = useNavigate();
//   const { id } = useParams(); // if available = Update Mode

//   const { data: courses } = useGetCoursesQuery();
//   const courseToEdit = id ? courses?.find((c) => c._id === id) : null;

//   const [createCourse] = useCreateCourseMutation();
//   const [updateCourse] = useUpdateCourseMutation();

//   const [courseData, setCourseData] = useState({
//     title: "",
//     price: "",
//     rating: 0,
//     published: true,
//     image: null,
//   });

//   const [imagePreview, setImagePreview] = useState(null);

//   // ------------------------------
//   // AUTO FILL FIELDS IN UPDATE MODE
//   // ------------------------------
//   useEffect(() => {
//     if (courseToEdit) {
//       setCourseData({
//         title: courseToEdit.title,
//         price: courseToEdit.price,
//         rating: courseToEdit.rating,
//         published: courseToEdit.published,
//         image: null, // new upload only
//       });

//       setImagePreview(courseToEdit.image);
//     }
//   }, [courseToEdit]);

//   // ------------------------------
//   // INPUT HANDLER
//   // ------------------------------
//   const handleChange = (e) => {
//     const { name, value, type, checked, files } = e.target;

//     if (name === "image" && files?.[0]) {
//       setCourseData((prev) => ({ ...prev, image: files[0] }));
//       setImagePreview(URL.createObjectURL(files[0]));
//     } else {
//       setCourseData((prev) => ({
//         ...prev,
//         [name]: type === "checkbox" ? checked : value,
//       }));
//     }
//   };

//   // ------------------------------
//   // SUBMIT HANDLER (ADD + UPDATE)
//   // ------------------------------
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const formData = new FormData();
//     formData.append("title", courseData.title);
//     formData.append("price", courseData.price);
//     formData.append("rating", courseData.rating);
//     formData.append("published", courseData.published);

//     if (courseData.image) {
//       formData.append("image", courseData.image);
//     }

//     try {
//       if (id) {
//         // UPDATE COURSE
//         await updateCourse({ id, formData }).unwrap();
//         toast.success("Course updated successfully!");
//       } else {
//         // ADD COURSE
//         await createCourse(formData).unwrap();
//         toast.success("Course added successfully!");
//       }

//       setTimeout(() => navigate("/admin"), 1200);
//     } catch (error) {
//       console.error(error);
//       toast.error("Something went wrong!");
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto mt-16 p-6 bg-white rounded-lg shadow-lg">
//       <Toaster position="top-right" />

//       <h1 className="text-2xl font-bold mb-6">
//         {id ? "Update Course" : "Add New Course"}
//       </h1>

//       <form onSubmit={handleSubmit} className="space-y-5">
        
//         {/* TITLE */}
//         <div>
//           <label className="block mb-1 font-medium">Course Title</label>
//           <input
//             type="text"
//             name="title"
//             value={courseData.title}
//             onChange={handleChange}
//             placeholder="Enter course title"
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//             required
//           />
//         </div>

//         {/* IMAGE */}
//         <div>
//           <label className="block mb-1 font-medium">Course Image</label>
//           <input
//             type="file"
//             name="image"
//             accept="image/*"
//             onChange={handleChange}
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//           />

//           {imagePreview && (
//             <img
//               src={imagePreview}
//               alt="Preview"
//               className="mt-3 w-48 h-32 object-cover rounded border"
//             />
//           )}
//         </div>

//         {/* PRICE */}
//         <div>
//           <label className="block mb-1 font-medium">Price</label>
//           <input
//             type="text"
//             name="price"
//             value={courseData.price}
//             onChange={handleChange}
//             placeholder="Free or amount"
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//             required
//           />
//         </div>

//         {/* RATING */}
//         <div>
//           <label className="block mb-1 font-medium">Rating</label>
//           <input
//             type="number"
//             name="rating"
//             value={courseData.rating}
//             onChange={handleChange}
//             min={0}
//             max={5}
//             step={0.1}
//             className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
//           />
//         </div>

//         {/* PUBLISHED */}
//         <div className="flex items-center gap-2">
//           <input
//             type="checkbox"
//             name="published"
//             checked={courseData.published}
//             onChange={handleChange}
//             className="h-4 w-4"
//           />
//           <label className="font-medium">Published</label>
//         </div>

//         {/* SUBMIT BUTTON */}
//         <div className="flex justify-end">
//           <button
//             type="submit"
//             className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
//           >
//             {id ? "Update Course" : "Add Course"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddCourse;









import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useGetCoursesQuery,
} from "../../../redux/slices/courseApiSlice";

import { Toaster, toast } from "react-hot-toast";

const AddCourse = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // if available = Update Mode

  const { data: courses } = useGetCoursesQuery();
  const courseToEdit = id ? courses?.find((c) => c._id === id) : null;

  const [createCourse] = useCreateCourseMutation();
  const [updateCourse] = useUpdateCourseMutation();

  const [loading, setLoading] = useState(false);

  const [courseData, setCourseData] = useState({
    title: "",
    price: "",
    rating: 0,
    published: true,
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);

  // Auto-fill fields in update mode
  useEffect(() => {
    if (courseToEdit) {
      setCourseData({
        title: courseToEdit.title,
        price: courseToEdit.price,
        rating: courseToEdit.rating,
        published: courseToEdit.published,
        image: null,
      });

      setImagePreview(courseToEdit.image);
    }
  }, [courseToEdit]);

  // Input handler
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (name === "image" && files?.[0]) {
      setCourseData((prev) => ({ ...prev, image: files[0] }));
      setImagePreview(URL.createObjectURL(files[0]));
    } else {
      setCourseData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("title", courseData.title);
    formData.append("price", courseData.price);
    formData.append("rating", courseData.rating);
    formData.append("published", courseData.published);

    if (courseData.image) {
      formData.append("image", courseData.image);
    }

    try {
      if (id) {
        await updateCourse({ id, formData }).unwrap();
        toast.success("Course updated successfully!");
      } else {
        await createCourse(formData).unwrap();
        toast.success("Course added successfully!");
      }

      setTimeout(() => navigate("/admin"), 1200);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-16 p-6 bg-white rounded-lg shadow-lg">
      <Toaster position="top-right" />

      <h1 className="text-2xl font-bold mb-6">
        {id ? "Update Course" : "Add New Course"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* TITLE */}
        <div>
          <label className="block mb-1 font-medium">Course Title</label>
          <input
            type="text"
            name="title"
            value={courseData.title}
            onChange={handleChange}
            placeholder="Enter course title"
            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        {/* IMAGE */}
        <div>
          <label className="block mb-1 font-medium">Course Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
          />

          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="mt-3 w-48 h-32 object-cover rounded border"
            />
          )}
        </div>

        {/* PRICE */}
        <div>
          <label className="block mb-1 font-medium">Price</label>
          <input
            type="text"
            name="price"
            value={courseData.price}
            onChange={handleChange}
            placeholder="Free or amount"
            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        {/* RATING */}
        <div>
          <label className="block mb-1 font-medium">Rating</label>
          <input
            type="number"
            name="rating"
            value={courseData.rating}
            onChange={handleChange}
            min={0}
            max={5}
            step={0.1}
            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* PUBLISHED */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="published"
            checked={courseData.published}
            onChange={handleChange}
            className="h-4 w-4"
          />
          <label className="font-medium">Published</label>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className={`bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2 ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : null}
            {id ? "Update Course" : "Add Course"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCourse;
