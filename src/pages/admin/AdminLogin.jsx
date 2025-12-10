import React, { useState } from "react";
import { useLoginAdminMutation } from "../../redux/slices/adminApi";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginAdmin] = useLoginAdminMutation();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError("");
  //   try {
  //     const res = await loginAdmin({ email, password }).unwrap();
  //     localStorage.setItem("adminToken", res.token);
  //     navigate("/admin");
  //   } catch (err) {
  //     setError("Invalid email or password. Please signup first if you don't have an account.");
  //   }
  // };



  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const res = await loginAdmin({ email, password }).unwrap();

    // Save token and role
    localStorage.setItem("adminToken", res.token);
    localStorage.setItem("role", res.role);

    // Navigate based on role
    if (res.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/"); // normal user
    }
  } catch (err) {
    setError("Invalid email or password. Please signup first if you don't have an account.");
  }
};


  return (
    <div className="flex justify-center items-center min-h-screen bg-linear-to-r ">
      <div className="bg-white rounded-2xl shadow-2xl w-96 p-8">
        <div className="text-center mb-6">
          <img
            src="/images/logo.png"
            alt="Tech Hub Logo"
            className="mx-auto h-16 w-16 object-contain mb-4"
          />
          <h2 className="text-3xl font-bold text-gray-800">Admin Login</h2>
          <p className="text-gray-500 mt-1">Welcome back! Please login to continue.</p>
        </div>

        {error && <p className="text-red-600 mb-4 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold shadow-md hover:bg-blue-700 transition-all"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/admin/signup")}
              className="text-blue-600 font-semibold cursor-pointer hover:underline"
            >
              Signup
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;


