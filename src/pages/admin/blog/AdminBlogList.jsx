import React from "react";
import { useGetBlogsQuery,useDeleteBlogMutation } from "../../../redux/slices/blogApiSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AdminBlogList = () => {
  const navigate = useNavigate();
  const { data: blogs, isLoading } = useGetBlogsQuery();
  const [deleteBlog] = useDeleteBlogMutation();

  const handleDelete = async (id) => {
    try {
      await deleteBlog(id).unwrap();
      toast.success("Blog deleted successfully");
    } catch (err) {
      toast.error("Failed to delete blog");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Blogs</h2>
        <button
          onClick={() => navigate("/admin/blog/create")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Create Blog
        </button>
      </div>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">Title</th>
              <th className="p-2 text-left">Created By</th>
              <th className="p-2 text-left">Created At</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr key={blog._id} className="border-t">
                <td className="p-2">{blog.title}</td>
                <td className="p-2">{blog.createdBy}</td>
                <td className="p-2">{new Date(blog.createdAt).toLocaleDateString()}</td>
                <td className="p-2 flex gap-2">
                  <button
                    onClick={() => navigate(`/admin/blog/edit/${blog._id}`)}
                    className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminBlogList;
