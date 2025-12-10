// src/pages/admin/blog/AdminBlogForm.jsx
// import React, { useState, useEffect } from "react";
// import { useCreateBlogMutation, useUpdateBlogMutation, useGetBlogByIdQuery } from "../../../redux/slices/blogApiSlice";
// import { useNavigate, useParams } from "react-router-dom";
// import { EditorContent, useEditor } from "@tiptap/react";
// import StarterKit from "@tiptap/starter-kit";
// import Image from "@tiptap/extension-image";
// import toast from "react-hot-toast";

// const AdminBlogForm = () => {
//   const navigate = useNavigate();
//   const { id } = useParams(); // For edit
//   const isEdit = !!id;

//   const { data: blogData } = useGetBlogByIdQuery(id, { skip: !isEdit });
//   const [createBlog] = useCreateBlogMutation();
//   const [updateBlog] = useUpdateBlogMutation();

//   const [title, setTitle] = useState("");
//   const [subtitle, setSubtitle] = useState("");
//   const [imageFile, setImageFile] = useState(null);

//   // Initialize TipTap editor
//   const editor = useEditor({
//     extensions: [StarterKit, Image],
//     content: "",
//   });

//   // Populate form fields when editing
//   useEffect(() => {
//     if (isEdit && blogData) {
//       setTitle(blogData.title || "");
//       setSubtitle(blogData.subtitle || "");
//       if (editor) {
//         editor.commands.setContent(blogData.content || "");
//       }
//     }
//   }, [blogData, isEdit, editor]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append("title", title);
//     formData.append("subtitle", subtitle);
//     formData.append("content", editor.getHTML()); // TipTap content
//     if (imageFile) formData.append("image", imageFile);

//     try {
//       if (isEdit) {
//         await updateBlog({ id, formData }).unwrap();
//         toast.success("Blog updated successfully");
//       } else {
//         await createBlog(formData).unwrap();
//         toast.success("Blog created successfully");
//       }
//       navigate("/admin/blogs");
//     } catch (err) {
//       console.error(err);
//       toast.error("Error creating/updating blog");
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow mt-16">
//       <h2 className="text-2xl font-bold mb-6">{isEdit ? "Edit Blog" : "Create Blog"}</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input
//           type="text"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           placeholder="Title"
//           required
//           className="w-full p-2 border border-gray-300 rounded"
//         />
//         <input
//           type="text"
//           value={subtitle}
//           onChange={(e) => setSubtitle(e.target.value)}
//           placeholder="Subtitle"
//           className="w-full p-2 border border-gray-300 rounded"
//         />
        
//         {/* TipTap Editor */}
//         <div className="border border-gray-300 rounded p-2 min-h-[200px]">
//           {editor && <EditorContent editor={editor} />}
//         </div>

//         <input
//           type="file"
//           accept="image/*"
//           onChange={(e) => setImageFile(e.target.files[0])}
//         />

//         <button
//           type="submit"
//           className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           {isEdit ? "Update Blog" : "Publish Blog"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AdminBlogForm;






// src/pages/admin/blogs/AdminBlogForm.jsx
// import React, { useState, useEffect } from "react";
// import {
//   useCreateBlogMutation,
//   useUpdateBlogMutation,
//   useGetBlogByIdQuery,
// } from "../../../redux/slices/blogApiSlice";
// import { useNavigate, useParams } from "react-router-dom";
// import { EditorContent, useEditor } from "@tiptap/react";
// import StarterKit from "@tiptap/starter-kit";
// import Image from "@tiptap/extension-image";
// import toast from "react-hot-toast";

// const AdminBlogForm = () => {
//   const navigate = useNavigate();
//   const { id } = useParams(); // Blog ID for edit
//   const isEdit = !!id;

//   // Fetch blog data for edit
//   const { data: blogData, isFetching } = useGetBlogByIdQuery(id, { skip: !isEdit });

//   const [createBlog] = useCreateBlogMutation();
//   const [updateBlog] = useUpdateBlogMutation();

//   const [title, setTitle] = useState("");
//   const [subtitle, setSubtitle] = useState("");
//   const [imageFile, setImageFile] = useState(null);
//   const [previewImage, setPreviewImage] = useState(""); // for existing image preview

//   // Initialize TipTap editor
//   const editor = useEditor({
//     extensions: [StarterKit, Image],
//     content: "", // initially empty
//   });

//   // Populate form fields when editing
//   useEffect(() => {
//     if (isEdit && blogData && !isFetching && editor) {
//       // Handle backend response: blogData.blog or blogData directly
//       const blog = blogData.blog || blogData;
//       setTitle(blog.title || "");
//       setSubtitle(blog.subtitle || "");
//       setPreviewImage(blog.imageUrl || ""); // existing image preview
//       if (blog.content) {
//         editor.commands.setContent(blog.content);
//       }
//     }
//   }, [blogData, isEdit, editor, isFetching]);

//   // Handle image selection and preview
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     setImageFile(file);
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => setPreviewImage(reader.result);
//       reader.readAsDataURL(file);
//     }
//   };

//   // Form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append("title", title);
//     formData.append("subtitle", subtitle);
//     formData.append("content", editor.getHTML());
//     if (imageFile) formData.append("image", imageFile);

//     try {
//       if (isEdit) {
//         await updateBlog({ id, formData }).unwrap();
//         toast.success("Blog updated successfully");
//       } else {
//         await createBlog(formData).unwrap();
//         toast.success("Blog created successfully");
//       }
//       navigate("/admin/blogs");
//     } catch (err) {
//       console.error(err);
//       toast.error("Error creating/updating blog");
//     }
//   };

//   // Show loading while fetching blog data
//   if (isEdit && isFetching) return <p className="text-center mt-10">Loading blog data...</p>;

//   return (
//     <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow mt-16">
//       <h2 className="text-2xl font-bold mb-6">{isEdit ? "Edit Blog" : "Create Blog"}</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* Title */}
//         <input
//           type="text"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           placeholder="Title"
//           required
//           className="w-full p-2 border border-gray-300 rounded"
//         />

//         {/* Subtitle */}
//         <input
//           type="text"
//           value={subtitle}
//           onChange={(e) => setSubtitle(e.target.value)}
//           placeholder="Subtitle"
//           className="w-full p-2 border border-gray-300 rounded"
//         />

//         {/* TipTap Editor */}
//         <div className="border border-gray-300 rounded p-2 min-h-[200px]">
//           {editor && <EditorContent editor={editor} />}
//         </div>

//         {/* Image Preview */}
//         {previewImage && (
//           <div className="mt-2">
//             <p className="text-sm text-gray-600 mb-1">Image Preview:</p>
//             <img src={previewImage} alt="Preview" className="w-64 h-40 object-cover rounded" />
//           </div>
//         )}

//         {/* Image Upload */}
//         <input
//           type="file"
//           accept="image/*"
//           onChange={handleImageChange}
//           className="mt-2"
//         />

//         {/* Submit */}
//         <button
//           type="submit"
//           className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           {isEdit ? "Update Blog" : "Publish Blog"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AdminBlogForm;














import React, { useState, useEffect } from "react";
import {
  useCreateBlogMutation,
  useUpdateBlogMutation,
  useGetBlogByIdQuery,
} from "../../../redux/slices/blogApiSlice";
import { useNavigate, useParams } from "react-router-dom";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import toast from "react-hot-toast";

const AdminBlogForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const { data: blogData, isFetching } = useGetBlogByIdQuery(id, { skip: !isEdit });

  const [createBlog] = useCreateBlogMutation();
  const [updateBlog] = useUpdateBlogMutation();

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewImage, setPreviewImage] = useState("");

  const [loading, setLoading] = useState(false);

  const editor = useEditor({
    extensions: [StarterKit, Image],
    content: "",
  });

  useEffect(() => {
    if (isEdit && blogData && !isFetching && editor) {
      const blog = blogData.blog || blogData;

      setTitle(blog.title || "");
      setSubtitle(blog.subtitle || "");
      setPreviewImage(blog.imageUrl || "");

      if (blog.content) {
        editor.commands.setContent(blog.content);
      }
    }
  }, [blogData, isEdit, editor, isFetching]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subtitle", subtitle);
    formData.append("content", editor.getHTML());
    if (imageFile) formData.append("image", imageFile);

    try {
      if (isEdit) {
        await updateBlog({ id, formData }).unwrap();
        toast.success("Blog updated successfully");
      } else {
        await createBlog(formData).unwrap();
        toast.success("Blog created successfully");
      }

      setTimeout(() => navigate("/admin"), 1000);
    } catch (err) {
      console.error(err);
      toast.error("Error creating/updating blog");
    } finally {
      setLoading(false);
    }
  };

  if (isEdit && isFetching)
    return <p className="text-center mt-10">Loading blog data...</p>;

  return (
    <div className="w-full max-w-3xl mx-auto p-4 sm:p-6 bg-white rounded shadow mt-16 overflow-hidden">
      <h2 className="text-2xl font-bold mb-6">{isEdit ? "Edit Blog" : "Create Blog"}</h2>

      <form onSubmit={handleSubmit} className="space-y-4 w-full">
        
        {/* Title */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          required
          className="w-full p-2 border border-gray-300 rounded"
        />

        {/* Subtitle */}
        <input
          type="text"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          placeholder="Subtitle"
          className="w-full p-2 border border-gray-300 rounded"
        />

        {/* TipTap Editor */}
        <div className="border border-gray-300 rounded p-2 min-h-[200px] w-full overflow-hidden wrap-break-words">
          {editor && <EditorContent editor={editor} />}
        </div>

        {/* Image Preview */}
        {previewImage && (
          <div className="mt-2 w-full">
            <p className="text-sm text-gray-600 mb-1">Image Preview:</p>
            <img
              src={previewImage}
              alt="Preview"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto object-cover rounded"
            />
          </div>
        )}

        {/* Image Upload */}
        <input type="file" accept="image/*" onChange={handleImageChange} className="mt-2 w-full" />

        {/* Submit Button with Loader */}
        <button
          type="submit"
          disabled={loading}
          className={`px-5 py-2 rounded text-white flex items-center gap-2
            ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
        >
          {loading && (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          )}
          {isEdit ? "Update Blog" : "Publish Blog"}
        </button>
      </form>
    </div>
  );
};

export default AdminBlogForm;

