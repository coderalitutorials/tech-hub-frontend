// // src/components/Navbar.jsx
// import React, { useState } from "react";
// import { FaWhatsapp } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();

//   const menuItems = [
//     { name: "Home", path: "/" },
//     { name: "Free Courses", path: "/freecourses" },
//     { name: "Paid Courses", path: "/paid-courses" },
//     { name: "Gallery", path: "/gallery" },
//     { name: "Blog", path: "/blog" },
//     { name: "Contact", path: "/contact" },
//   ];

//   const handleNavigation = (path) => {
//     navigate(path);
//     setOpen(false);
//     window.scrollTo(0, 0);
//   };

//   return (
//     <nav className="w-full bg-white fixed top-0 left-0 z-50 shadow-md">
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-20">

//         {/* Logo */}
//         <div className="shrink-0">
//           <a href="/" onClick={(e) => { e.preventDefault(); handleNavigation("/"); }}>
//             <img 
//               src="/images/logo.png" 
//               alt="Tech Hub Logo" 
//               className="h-14 w-auto object-contain" 
//             />
//           </a>
//         </div>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex items-center space-x-8 font-medium">
//           {menuItems.map((item) => (
//             <li
//               key={item.name}
//               onClick={() => handleNavigation(item.path)}
//               className="relative text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer
//                          after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 
//                          after:bg-blue-600 after:transition-all after:duration-300
//                          hover:after:w-full"
//             >
//               {item.name}
//             </li>
//           ))}
//         </ul>

//         {/* WhatsApp Button - Desktop */}
//         <a
//           href="https://wa.me/92300662815"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="hidden md:flex items-center gap-3 bg-green-600 text-white rounded-full px-6 py-3 
//                      hover:bg-green-700 transition-all duration-300 shadow-lg font-medium"
//         >
//           <FaWhatsapp className="text-2xl" />
//           <span>Chat on WhatsApp</span>
//         </a>

// <button
//   onClick={() => setOpen(!open)}
//   className="md:hidden focus:outline-none z-50 p-2"
//   aria-label="Toggle menu"
// >
//   <div className="w-8 h-8 relative cursor-pointer">
//     <span className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 ${open ? 'top-3.5 rotate-45' : 'top-1'}`}></span>
//     <span className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 top-3.5 ${open ? 'opacity-0' : 'opacity-100'}`}></span>
//     <span className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 ${open ? 'top-3.5 -rotate-45' : 'top-6'}`}></span>
//   </div>
// </button>






//       </div>

//       {/* Mobile Menu Dropdown */}
//       {open && (
//         <div className="md:hidden absolute top-20 left-0 w-full bg-white shadow-2xl border-t-4 border-blue-600">
//           <div className="px-6 py-8 space-y-6">
//             {menuItems.map((item) => (
//               <p
//                 key={item.name}
//                 onClick={() => handleNavigation(item.path)}
//                 className="text-gray-800 hover:text-blue-600 text-xl font-semibold cursor-pointer 
//                            transition-colors duration-200 py-2 border-b border-gray-200"
//               >
//                 {item.name}
//               </p>
//             ))}

//             {/* WhatsApp Button - Mobile */}
//             <a
//               href="https://wa.me/92300662815"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center justify-center gap-4 bg-green-600 text-white rounded-full 
//                          px-8 py-4 w-full font-bold text-lg shadow-xl hover:bg-green-700 
//                          transition-all duration-300 mt-6"
//             >
//               <FaWhatsapp className="text-3xl" />
//               <span>Chat on WhatsApp</span>
//             </a>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
//}




// src/components/Navbar.jsx
// import React, { useState } from "react";
// import { FaWhatsapp } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();

//   const menuItems = [
//     { name: "Home", path: "/" },
//     { name: "Free Courses", path: "/freecourses" },
//     { name: "Paid Courses", path: "/paid-courses" },
//     { name: "Gallery", path: "/gallery" },
//     { name: "Blog", path: "/blogs" },
//     { name: "Contact", path: "/contact" },
//   ];

//   const handleNavigation = (path) => {
//     navigate(path);
//     setOpen(false);
//     window.scrollTo(0, 0);
//   };

//   const token = localStorage.getItem("adminToken"); // check if admin logged in

//   const handleLogout = () => {
//     localStorage.removeItem("adminToken");
//     handleNavigation("/"); // redirect to home
//   };

//   return (
//     <nav className="w-full bg-white fixed top-0 left-0 z-50 shadow-md">
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-20">

//         {/* Logo */}
//         <div className="shrink-0">
//           <a
//             href="/"
//             onClick={(e) => {
//               e.preventDefault();
//               handleNavigation("/");
//             }}
//           >
//             <img
//               src="/images/logo.png"
//               alt="Tech Hub Logo"
//               className="h-14 w-auto object-contain"
//             />
//           </a>
//         </div>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex items-center space-x-8 font-medium">
//           {menuItems.map((item) => (
//             <li
//               key={item.name}
//               onClick={() => handleNavigation(item.path)}
//               className="relative text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer
//                          after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 
//                          after:bg-blue-600 after:transition-all after:duration-300
//                          hover:after:w-full"
//             >
//               {item.name}
//             </li>
//           ))}

//           {/* Admin Links */}
//           {!token && (
//             <li
//               onClick={() => handleNavigation("/admin/login")}
//               className="text-gray-700 hover:text-blue-600 cursor-pointer"
//             >
//               Admin Login
//             </li>
//           )}
//           {token && (
//             <>
//               <li
//                 onClick={() => handleNavigation("/admin")}
//                 className="text-gray-700 hover:text-blue-600 cursor-pointer"
//               >
//                 Admin Dashboard
//               </li>
//               <li
//                 onClick={handleLogout}
//                 className="text-red-600 hover:text-red-800 cursor-pointer"
//               >
//                 Logout
//               </li>
//             </>
//           )}
//         </ul>

//         {/* WhatsApp Button - Desktop */}
//         <a
//           href="https://wa.me/92300662815"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="hidden md:flex items-center gap-3 bg-green-600 text-white rounded-full px-6 py-3 
//                      hover:bg-green-700 transition-all duration-300 shadow-lg font-medium"
//         >
//           <FaWhatsapp className="text-2xl" />
//           <span>Chat on WhatsApp</span>
//         </a>

//         {/* Mobile Hamburger */}
//         <button
//           onClick={() => setOpen(!open)}
//           className="md:hidden focus:outline-none z-50 p-2"
//           aria-label="Toggle menu"
//         >
//           <div className="w-8 h-8 relative cursor-pointer">
//             <span
//               className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 ${
//                 open ? "top-3.5 rotate-45" : "top-1"
//               }`}
//             ></span>
//             <span
//               className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 top-3.5 ${
//                 open ? "opacity-0" : "opacity-100"
//               }`}
//             ></span>
//             <span
//               className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 ${
//                 open ? "top-3.5 -rotate-45" : "top-6"
//               }`}
//             ></span>
//           </div>
//         </button>
//       </div>

//       {/* Mobile Menu Dropdown */}
//       {open && (
//         <div className="md:hidden absolute top-20 left-0 w-full bg-white shadow-2xl border-t-4 border-blue-600">
//           <div className="px-6 py-8 space-y-6">
//             {menuItems.map((item) => (
//               <p
//                 key={item.name}
//                 onClick={() => handleNavigation(item.path)}
//                 className="text-gray-800 hover:text-blue-600 text-xl font-semibold cursor-pointer 
//                            transition-colors duration-200 py-2 border-b border-gray-200"
//               >
//                 {item.name}
//               </p>
//             ))}

//             {/* Admin Links - Mobile */}
//             {!token && (
//               <p
//                 onClick={() => handleNavigation("/admin/login")}
//                 className="text-gray-800 hover:text-blue-600 text-xl font-semibold cursor-pointer py-2"
//               >
//                 Admin Login
//               </p>
//             )}
//             {token && (
//               <>
//                 <p
//                   onClick={() => handleNavigation("/admin")}
//                   className="text-gray-800 hover:text-blue-600 text-xl font-semibold cursor-pointer py-2"
//                 >
//                   Admin Dashboard
//                 </p>
//                 <p
//                   onClick={handleLogout}
//                   className="text-red-600 hover:text-red-800 text-xl font-semibold cursor-pointer py-2"
//                 >
//                   Logout
//                 </p>
//               </>
//             )}

//             {/* WhatsApp Button - Mobile */}
//             <a
//               href="https://wa.me/92300662815"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center justify-center gap-4 bg-green-600 text-white rounded-full 
//                          px-8 py-4 w-full font-bold text-lg shadow-xl hover:bg-green-700 
//                          transition-all duration-300 mt-6"
//             >
//               <FaWhatsapp className="text-3xl" />
//               <span>Chat on WhatsApp</span>
//             </a>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }













// import React, { useState, useEffect } from "react";
// import { FaWhatsapp } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { useGetAdminRoleQuery } from "../redux/slices/adminApi"; // update path accordingly

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [role, setRole] = useState(null); // dynamic role
//   const navigate = useNavigate();

//   const menuItems = [
//     { name: "Home", path: "/" },
//     { name: "Free Courses", path: "/freecourses" },
//     { name: "Paid Courses", path: "/paid-courses" },
//     { name: "Gallery", path: "/gallery" },
//     { name: "Blog", path: "/blogs" },
//     { name: "Contact", path: "/contact" },
//   ];

//   const handleNavigation = (path) => {
//     navigate(path);
//     setOpen(false);
//     window.scrollTo(0, 0);
//   };

//   const token = localStorage.getItem("adminToken");

//   // Fetch role from backend
//   const { data, isSuccess, refetch } = useGetAdminRoleQuery(undefined, {
//     skip: !token, // only fetch if token exists
//   });

//   useEffect(() => {
//     if (isSuccess && data) {
//       setRole(data.role);
//       localStorage.setItem("role", data.role); // optional: persist locally
//     }
//   }, [isSuccess, data]);

//   const handleLogout = () => {
//     localStorage.removeItem("adminToken");
//     localStorage.removeItem("role");
//     setRole(null);
//     handleNavigation("/"); // redirect to home
//   };

//   return (
//     <nav className="w-full bg-white fixed top-0 left-0 z-50 shadow-md">
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-20">

//         {/* Logo */}
//         <div className="shrink-0">
//           <a
//             href="/"
//             onClick={(e) => {
//               e.preventDefault();
//               handleNavigation("/");
//             }}
//           >
//             <img
//               src="/images/logo.png"
//               alt="Tech Hub Logo"
//               className="h-14 w-auto object-contain"
//             />
//           </a>
//         </div>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex items-center space-x-8 font-medium">
//           {menuItems.map((item) => (
//             <li
//               key={item.name}
//               onClick={() => handleNavigation(item.path)}
//               className="relative text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer
//                          after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 
//                          after:bg-blue-600 after:transition-all after:duration-300
//                          hover:after:w-full"
//             >
//               {item.name}
//             </li>
//           ))}

//           {!token && (
//             <li
//               onClick={() => handleNavigation("/admin/login")}
//               className="text-gray-700 hover:text-blue-600 cursor-pointer"
//             >
//               Admin Login
//             </li>
//           )}

//           {token && role === "admin" && (
//             <>
//               <li
//                 onClick={() => handleNavigation("/admin")}
//                 className="text-gray-700 hover:text-blue-600 cursor-pointer"
//               >
//                 Admin Dashboard
//               </li>
//               <li
//                 onClick={handleLogout}
//                 className="text-red-600 hover:text-red-800 cursor-pointer"
//               >
//                 Logout
//               </li>
//             </>
//           )}

//           {token && role && role !== "admin" && (
//             <li
//               onClick={handleLogout}
//               className="text-red-600 hover:text-red-800 cursor-pointer"
//             >
//               Logout
//             </li>
//           )}
//         </ul>

//         {/* WhatsApp Button - Desktop */}
//         <a
//           href="https://wa.me/92300662815"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="hidden md:flex items-center gap-3 bg-green-600 text-white rounded-full px-6 py-3 
//                      hover:bg-green-700 transition-all duration-300 shadow-lg font-medium"
//         >
//           <FaWhatsapp className="text-2xl" />
//           <span>Chat on WhatsApp</span>
//         </a>

//         {/* Mobile Hamburger */}
//         <button
//           onClick={() => setOpen(!open)}
//           className="md:hidden focus:outline-none z-50 p-2"
//           aria-label="Toggle menu"
//         >
//           <div className="w-8 h-8 relative cursor-pointer">
//             <span
//               className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 ${
//                 open ? "top-3.5 rotate-45" : "top-1"
//               }`}
//             ></span>
//             <span
//               className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 top-3.5 ${
//                 open ? "opacity-0" : "opacity-100"
//               }`}
//             ></span>
//             <span
//               className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 ${
//                 open ? "top-3.5 -rotate-45" : "top-6"
//               }`}
//             ></span>
//           </div>
//         </button>
//       </div>

//       {/* Mobile Menu Dropdown */}
//       {open && (
//         <div className="md:hidden absolute top-20 left-0 w-full bg-white shadow-2xl border-t-4 border-blue-600">
//           <div className="px-6 py-8 space-y-6">
//             {menuItems.map((item) => (
//               <p
//                 key={item.name}
//                 onClick={() => handleNavigation(item.path)}
//                 className="text-gray-800 hover:text-blue-600 text-xl font-semibold cursor-pointer 
//                            transition-colors duration-200 py-2 border-b border-gray-200"
//               >
//                 {item.name}
//               </p>
//             ))}

//             {!token && (
//               <p
//                 onClick={() => handleNavigation("/admin/login")}
//                 className="text-gray-800 hover:text-blue-600 text-xl font-semibold cursor-pointer py-2"
//               >
//                 Login
//               </p>
//             )}

//             {token && role === "admin" && (
//               <>
//                 <p
//                   onClick={() => handleNavigation("/admin")}
//                   className="text-gray-800 hover:text-blue-600 text-xl font-semibold cursor-pointer py-2"
//                 >
//                   Admin Dashboard
//                 </p>
//                 <p
//                   onClick={handleLogout}
//                   className="text-red-600 hover:text-red-800 text-xl font-semibold cursor-pointer py-2"
//                 >
//                   Logout
//                 </p>
//               </>
//             )}

//             {token && role && role !== "admin" && (
//               <p
//                 onClick={handleLogout}
//                 className="text-red-600 hover:text-red-800 text-xl font-semibold cursor-pointer py-2"
//               >
//                 Logout
//               </p>
//             )}

//             {/* WhatsApp Button - Mobile */}
//             <a
//               href="https://wa.me/92300662815"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center justify-center gap-4 bg-green-600 text-white rounded-full 
//                          px-8 py-4 w-full font-bold text-lg shadow-xl hover:bg-green-700 
//                          transition-all duration-300 mt-6"
//             >
//               <FaWhatsapp className="text-3xl" />
//               <span>Chat on WhatsApp</span>
//             </a>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }













import React, { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useGetAdminRoleQuery } from "../redux/slices/adminApi"; // update path accordingly

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // Token and role state synced with localStorage
  const [token, setToken] = useState(localStorage.getItem("adminToken"));
  const [role, setRole] = useState(localStorage.getItem("role") || null);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Free Courses", path: "/freecourses" },
    { name: "Paid Courses", path: "/paid-courses" },
    { name: "Gallery", path: "/gallery" },
    { name: "Blog", path: "/blogs" },
    { name: "Contact", path: "/contact" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setOpen(false);
    window.scrollTo(0, 0);
  };

  // Fetch role from backend if token exists
  const { data, isSuccess } = useGetAdminRoleQuery(undefined, {
    skip: !token,
  });

  useEffect(() => {
    if (isSuccess && data) {
      setRole(data.role);
      localStorage.setItem("role", data.role);
    }
  }, [isSuccess, data]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("role");
    setToken(null);
    setRole(null);
    handleNavigation("/");
  };

  return (
    <nav className="w-full bg-white fixed top-0 left-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        {/* Logo */}
        <div className="shrink-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavigation("/");
            }}
          >
            <img
              src="/images/logo.png"
              alt="Tech Hub Logo"
              className="h-14 w-auto object-contain"
            />
          </a>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8 font-medium">
          {menuItems.map((item) => (
            <li
              key={item.name}
              onClick={() => handleNavigation(item.path)}
              className="relative text-gray-700 hover:text-blue-600 transition-colors duration-300 cursor-pointer
                         after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 
                         after:bg-blue-600 after:transition-all after:duration-300
                         hover:after:w-full"
            >
              {item.name}
            </li>
          ))}

          {/* Conditional Buttons */}
          {!token && (
            <li
              onClick={() => handleNavigation("/admin/login")}
              className="text-gray-700 hover:text-blue-600 cursor-pointer"
            >
              Login
            </li>
          )}

          {token && role === "admin" && (
            <>
              <li
                onClick={() => handleNavigation("/admin")}
                className="text-gray-700 hover:text-blue-600 cursor-pointer"
              >
                Admin Dashboard
              </li>
              <li
                onClick={handleLogout}
                className="text-red-600 hover:text-red-800 cursor-pointer"
              >
                Logout
              </li>
            </>
          )}

          {token && role && role !== "admin" && (
            <li
              onClick={handleLogout}
              className="text-red-600 hover:text-red-800 cursor-pointer"
            >
              Logout
            </li>
          )}
        </ul>

        {/* WhatsApp Button - Desktop */}
        <a
          href="https://wa.me/92300662815"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-3 bg-green-600 text-white rounded-full px-6 py-3 
                     hover:bg-green-700 transition-all duration-300 shadow-lg font-medium"
        >
          <FaWhatsapp className="text-2xl" />
          <span>Chat on WhatsApp</span>
        </a>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden focus:outline-none z-50 p-2"
          aria-label="Toggle menu"
        >
          <div className="w-8 h-8 relative cursor-pointer">
            <span
              className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 ${
                open ? "top-3.5 rotate-45" : "top-1"
              }`}
            ></span>
            <span
              className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 top-3.5 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            ></span>
            <span
              className={`absolute block w-8 h-1 bg-gray-800 rounded-full transition-all duration-300 ${
                open ? "top-3.5 -rotate-45" : "top-6"
              }`}
            ></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white shadow-2xl border-t-4 border-blue-600">
          <div className="px-6 py-8 space-y-6">
            {menuItems.map((item) => (
              <p
                key={item.name}
                onClick={() => handleNavigation(item.path)}
                className="text-gray-800 hover:text-blue-600 text-xl font-semibold cursor-pointer 
                           transition-colors duration-200 py-2 border-b border-gray-200"
              >
                {item.name}
              </p>
            ))}

            {/* Conditional Buttons */}
            {!token && (
              <p
                onClick={() => handleNavigation("/admin/login")}
                className="text-gray-800 hover:text-blue-600 text-xl font-semibold cursor-pointer py-2"
              >
               Login
              </p>
            )}

            {token && role === "admin" && (
              <>
                <p
                  onClick={() => handleNavigation("/admin")}
                  className="text-gray-800 hover:text-blue-600 text-xl font-semibold cursor-pointer py-2"
                >
                  Admin Dashboard
                </p>
                <p
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-800 text-xl font-semibold cursor-pointer py-2"
                >
                  Logout
                </p>
              </>
            )}

            {token && role && role !== "admin" && (
              <p
                onClick={handleLogout}
                className="text-red-600 hover:text-red-800 text-xl font-semibold cursor-pointer py-2"
              >
                Logout
              </p>
            )}

            {/* WhatsApp Button - Mobile */}
            <a
              href="https://wa.me/92300662815"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-4 bg-green-600 text-white rounded-full 
                         px-8 py-4 w-full font-bold text-lg shadow-xl hover:bg-green-700 
                         transition-all duration-300 mt-6"
            >
              <FaWhatsapp className="text-3xl" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
