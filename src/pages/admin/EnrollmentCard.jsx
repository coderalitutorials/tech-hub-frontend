// // src/components/admin/EnrollmentCards.jsx
// import React from "react";

// const EnrollmentCards = ({ enrollments }) => {
//   return (
//     <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full">
//       {enrollments?.map((s) => (
//         <div
//           key={s._id}
//           className="bg-white rounded-xl shadow-md p-5 border hover:shadow-xl transition duration-200"
//         >
//           {/* TOP */}
//           <div className="flex items-center gap-4 mb-4">
//             <img
//               src={s.passportSizePhoto}
//               className="w-20 h-20 rounded-full object-cover border"
//               alt="Passport"
//             />
//             <div className="flex-1">
//               <h2 className="text-lg font-bold">{s.candidateName}</h2>
//               <p className="text-gray-500 text-sm">{s.courseFirstPreference}</p>
//               <p className="text-gray-500 text-sm">{s.branch}</p>
//             </div>
//           </div>

//           {/* DETAILS */}
//           <div className="text-sm text-gray-700 space-y-1">
//             <p><b>Father:</b> {s.fatherName}</p>
//             <p><b>CNIC:</b> {s.cnic}</p>
//             <p><b>DOB:</b> {new Date(s.dateOfBirth).toLocaleDateString()}</p>
//             <p><b>Phone:</b> {s.studentPhone}</p>
//             {s.alternativePhone && <p><b>Alt Phone:</b> {s.alternativePhone}</p>}
//             {s.email && <p><b>Email:</b> {s.email}</p>}
//             <p><b>Domicile:</b> {s.domicile}</p>
//             <p><b>Address:</b> {s.address}</p>
//             <p>
//               <b>Education:</b> {s.educationLevel}
//               {s.otherEducation && ` (${s.otherEducation})`}
//             </p>
//             {s.courseSecondPreference && (
//               <p><b>Second Choice:</b> {s.courseSecondPreference}</p>
//             )}
//           </div>

//           {/* CNIC PHOTO */}
//           <div className="mt-4">
//             <img
//               src={s.cnicPhoto}
//               className="w-32 h-20 object-cover border rounded-md"
//               alt="CNIC"
//             />
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default EnrollmentCards;




// import React from "react";
// import { useDeleteEnrollmentMutation } from "../../redux/slices/enrollmentApiSlice";

// const EnrollmentCards = ({ enrollments }) => {
//   const [deleteEnrollment] = useDeleteEnrollmentMutation();

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this enrollment?")) {
//       try {
//         await deleteEnrollment(id).unwrap();
//         alert("Enrollment deleted successfully");
//       } catch (err) {
//         alert(err.data?.message || "Failed to delete enrollment");
//       }
//     }
//   };

//   return (
//     <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full">
//       {enrollments?.map((s) => (
//         <div
//           key={s._id}
//           className="bg-white rounded-xl shadow-md p-5 border hover:shadow-xl transition duration-200"
//         >
//           {/* TOP */}
//           <div className="flex items-center gap-4 mb-4">
//             <img
//               src={s.passportSizePhoto}
//               className="w-20 h-20 rounded-full object-cover border"
//               alt="Passport"
//             />
//             <div className="flex-1">
//               <h2 className="text-lg font-bold">{s.candidateName}</h2>
//               <p className="text-gray-500 text-sm">{s.courseFirstPreference}</p>
//               <p className="text-gray-500 text-sm">{s.branch}</p>
//             </div>
//           </div>

//           {/* DETAILS */}
//           <div className="text-sm text-gray-700 space-y-1">
//             <p><b>Father:</b> {s.fatherName}</p>
//             <p><b>CNIC:</b> {s.cnic}</p>
//             <p><b>DOB:</b> {new Date(s.dateOfBirth).toLocaleDateString()}</p>
//             <p><b>Phone:</b> {s.studentPhone}</p>
//             {s.alternativePhone && <p><b>Alt Phone:</b> {s.alternativePhone}</p>}
//             {s.email && <p><b>Email:</b> {s.email}</p>}
//             <p><b>Domicile:</b> {s.domicile}</p>
//             <p><b>Address:</b> {s.address}</p>
//             <p>
//               <b>Education:</b> {s.educationLevel}
//               {s.otherEducation && ` (${s.otherEducation})`}
//             </p>
//             {s.courseSecondPreference && (
//               <p><b>Second Choice:</b> {s.courseSecondPreference}</p>
//             )}
//           </div>

//           {/* CNIC PHOTO */}
//           <div className="mt-4 flex justify-between">
//             <img
//               src={s.cnicPhoto}
//               className="w-32 h-20 object-cover border rounded-md"
//               alt="CNIC"
//             />
//               <button
//               onClick={() => handleDelete(s._id)}
//               className="bg-red-600 h-10 mt-7 hover:bg-red-700 text-white font-bold  px-7 rounded-lg shadow-md transition duration-200"
//             >
//               Delete
//             </button>
//           </div>

        
//         </div>
//       ))}
//     </div>
//   );
// };

// export default EnrollmentCards;

import React, { useState } from "react";
import { useDeleteEnrollmentMutation } from "../../redux/slices/enrollmentApiSlice";

const EnrollmentCards = ({ enrollments }) => {
  const [deleteEnrollment] = useDeleteEnrollmentMutation();
  const [confirmId, setConfirmId] = useState(null); // card id for showing confirmation
  const [loadingId, setLoadingId] = useState(null); // card id for loading

  const handleDelete = async (id) => {
    setLoadingId(id); // show loading
    try {
      await deleteEnrollment(id).unwrap();
      setLoadingId(null);
      setConfirmId(null);
    } catch (err) {
      alert(err.data?.message || "Failed to delete enrollment");
      setLoadingId(null);
      setConfirmId(null);
    }
  };

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full">
      {enrollments?.map((s) => (
        <div
          key={s._id}
          className="relative bg-white rounded-xl shadow-md p-5 border hover:shadow-xl transition duration-200"
        >
          {/* TOP */}
          <div className="flex items-center gap-4 mb-4">
            <img
              src={s.passportSizePhoto}
              className="w-20 h-20 rounded-full object-cover border"
              alt="Passport"
            />
            <div className="flex-1">
              <h2 className="text-lg font-bold">{s.candidateName}</h2>
              <p className="text-gray-500 text-sm">{s.courseFirstPreference}</p>
              <p className="text-gray-500 text-sm">{s.branch}</p>
            </div>
          </div>

          {/* DETAILS */}
          <div className="text-sm text-gray-700 space-y-1">
            <p><b>Father:</b> {s.fatherName}</p>
            <p><b>CNIC:</b> {s.cnic}</p>
            <p><b>DOB:</b> {new Date(s.dateOfBirth).toLocaleDateString()}</p>
            <p><b>Phone:</b> {s.studentPhone}</p>
            {s.alternativePhone && <p><b>Alt Phone:</b> {s.alternativePhone}</p>}
            {s.email && <p><b>Email:</b> {s.email}</p>}
            <p><b>Domicile:</b> {s.domicile}</p>
            <p><b>Address:</b> {s.address}</p>
            <p>
              <b>Education:</b> {s.educationLevel}
              {s.otherEducation && ` (${s.otherEducation})`}
            </p>
            {s.courseSecondPreference && (
              <p><b>Second Choice:</b> {s.courseSecondPreference}</p>
            )}
          </div>

          {/* CNIC PHOTO */}
          <div className="mt-4 flex justify-between items-center">
            <img
              src={s.cnicPhoto}
              className="w-32 h-20 object-cover border rounded-md"
              alt="CNIC"
            />
            <button
              onClick={() => setConfirmId(s._id)}
              className="bg-red-600 h-10 hover:bg-red-700 text-white font-bold px-7 rounded-lg shadow-md transition duration-200"
            >
              Delete
            </button>
          </div>

          {/* Inline Centered Confirmation */}
          {confirmId === s._id && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              {/* Semi-transparent overlay */}
              <div className="absolute inset-0 bg-black opacity-40 rounded-xl"></div>

              {/* Confirmation Box */}
              <div className="bg-white rounded-xl shadow-xl p-6 z-20 w-80 text-center">
                {loadingId === s._id ? (
                  <p className="text-red-600 font-bold text-lg animate-pulse">Deleting...</p>
                ) : (
                  <>
                    <p className="text-gray-800 font-bold mb-4">
                      Are you sure you want to delete this enrollment?
                    </p>
                    <div className="flex justify-center gap-4">
                      <button
                        onClick={() => setConfirmId(null)}
                        className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleDelete(s._id)}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                      >
                        Yes, Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default EnrollmentCards;



