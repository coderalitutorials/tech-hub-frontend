// // src/pages/apply/Apply.jsx
// import React, { useState } from "react";
// import { Calendar, CheckCircle } from "lucide-react";
// import { useCreateEnrollmentMutation } from "../redux/slices/enrollmentApiSlice";

// export default function Apply() {
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [cnicFile, setCnicFile] = useState(null);
//   const [passportFile, setPassportFile] = useState(null);
//   const [cnicFileName, setCnicFileName] = useState("No file chosen");
//   const [passportFileName, setPassportFileName] = useState("No file chosen");

//   const [createEnrollment] = useCreateEnrollmentMutation();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const formData = new FormData();

//     Array.from(form.elements).forEach((el) => {
//       if (el.name && el.type !== "file") formData.append(el.name, el.value);
//     });

//     if (passportFile) formData.append("passportSizePhoto", passportFile);
//     if (cnicFile) formData.append("cnicPhoto", cnicFile);

//     try {
//       await createEnrollment(formData).unwrap();
//       setIsSubmitted(true);
//       setTimeout(() => setIsSubmitted(false), 8000);
//       form.reset();
//       setCnicFile(null);
//       setPassportFile(null);
//       setCnicFileName("No file chosen");
//       setPassportFileName("No file chosen");
//     } catch (error) {
//       alert(error.data?.message || "Something went wrong");
//     }
//   };

//   if (isSubmitted) {
//     return (
//       <div className="min-h-screen bg-linear-to-br from-blue-50 to-cyan-100 flex items-center justify-center p-6">
//         <div className="bg-white rounded-3xl shadow-2xl p-16 text-center max-w-2xl">
//           <CheckCircle className="w-32 h-32 text-green-600 mx-auto mb-8 animate-bounce" />
//           <h2 className="text-5xl font-bold text-gray-900 mb-6">Application Submitted!</h2>
//           <p className="text-3xl text-gray-700 leading-relaxed">
//             Aapki registration successfully ho gayi hai<br />
//             <span className="text-blue-600 font-bold text-4xl">NAVTTC (PMYSDP)</span>
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-6xl mx-auto p-5 md:p-10 pt-12 pb-24">
//       <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-t-8 border-blue-700">

//         {/* Header */}
//         <div className="bg-linear-to-r from-blue-700 to-blue-600 text-white px-10 py-12 text-center">
//           <h1 className="text-4xl md:text-3xl font-extrabold tracking-tight">Tech Hub Systems Faisalabad</h1>
//           <p className="text-xl md:text-2xl font-bold mt-5">(03 Months Government Sponsor Free Training Courses, Hi-Tech Field)</p>
//           <p className="text-3xl md:text-2xl font-bold mt-5">Student Registration Form</p>
//           <p className="md:text-2xl text-2xl font-extrabold mt-4 text-yellow-300 drop-shadow-2xl">NAVTTC(PMYSDP)</p>
//         </div>

//         {/* Form */}
//         <div className="p-8 md:p-14 bg-white">
//           <form onSubmit={handleSubmit} className="space-y-8">

//             {/* Row 1 */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">Candidate Name *</label>
//                 <input name="candidateName" type="text" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
//               </div>
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">Father Name *</label>
//                 <input name="fatherName" type="text" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
//               </div>
//             </div>

//             {/* Row 2 */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">CNIC/B-Form *</label>
//                 <input name="cnic" type="text" placeholder="3520212345671" required className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
//               </div>
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">Branch *</label>
//                 <select name="branch" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base">
//                   <option>Select Branch</option>
//                   <option>Faisalabad</option>
//                   <option>Shahdara</option>
//                   <option>Kasur</option>
//                   <option>Bahawalpur</option>
//                   <option>Quetta</option>
//                 </select>
//               </div>
//             </div>

//             {/* Row 3: DOB + Phone */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">Date of Birth *</label>
//                 <div className="relative">
//                   <input name="dateOfBirth" type="date" required className="w-full px-5 py-4 pl-12 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
//                   <Calendar className="absolute left-4 top-5 w-6 h-6 text-blue-600 pointer-events-none" />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">Student's Phone Number *</label>
//                 <input name="studentPhone" type="tel" placeholder="03xx-xxxxxxx" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
//               </div>
//             </div>

//             {/* Row 4: Alt Phone + Email */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">Alternative Phone Number</label>
//                 <input name="alternativePhone" type="tel" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
//               </div>
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">E-Mail *</label>
//                 <input name="email" type="email" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
//               </div>
//             </div>

//             {/* Row 5: Domicile + Address */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">Domicile</label>
//                 <input name="domicile" type="text" placeholder="e.g. Faisalabad" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
//               </div>
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">Complete Address *</label>
//                 <input name="address" type="text" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
//               </div>
//             </div>

//             {/* Row 6: Qualification + Other Education */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">Qualification *</label>
//                 <select name="educationLevel" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base">
//                   <option>Select Qualification</option>
//                   <option>FA</option>
//                   <option>FSc</option>
//                   <option>ICS</option>
//                   <option>ICom</option>
//                   <option>BA</option>
//                   <option>BSc</option>
//                   <option>BCom</option>
//                   <option>BS</option>
//                   <option>MSc</option>
//                   <option>MCom</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">Other Education (if any)</label>
//                 <input name="otherEducation" type="text" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
//               </div>
//             </div>

//             {/* Row 7: Course Preferences */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">First Preference *</label>
//                 <select name="courseFirstPreference" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base">
//                   <option>Select Course</option>
//                   <option>Cloud Computing - Azure</option>
//                   <option>Cloud Computing - AWS</option>
//                   <option>Full Stack Development - JavaScript</option>
//                   <option>Full Stack Development - MEAN</option>
//                   <option>Full Stack Development - MERN</option>
//                   <option>Digital Forensic & Cyber Security</option>
//                   <option>Cyber Security (CEH, CHFI)</option>
//                   <option>Google UX Design</option>
//                   <option>Graphic Designer / UI UX Design</option>
//                   <option>Advance Python Programming & Application</option>
//                   <option>Advance Web Application Development</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-2">Second Preference</label>
//                 <select name="courseSecondPreference" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base">
//                   <option>Select Course</option>
//                   <option>Cloud Computing - Azure</option>
//                   <option>Cloud Computing - AWS</option>
//                   <option>Full Stack Development - JavaScript</option>
//                   <option>Full Stack Development - MEAN</option>
//                   <option>Full Stack Development - MERN</option>
//                   <option>Digital Forensic & Cyber Security</option>
//                   <option>Cyber Security (CEH, CHFI)</option>
//                   <option>Google UX Design</option>
//                   <option>Graphic Designer / UI UX Design</option>
//                   <option>Advance Python Programming & Application</option>
//                   <option>Advance Web Application Development</option>
//                 </select>
//               </div>
//             </div>

//             {/* Row 8: File Uploads */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-3">Upload Passport Photo *</label>
//                 <div className="flex items-center space-x-4">
//                   <label className="cursor-pointer">
//                     <span className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md transition duration-200">Choose File</span>
//                     <input type="file" accept="image/*" required className="hidden" onChange={(e) => { setPassportFile(e.target.files[0]); setPassportFileName(e.target.files[0].name); }} />
//                   </label>
//                   <span className="text-gray-600 text-sm font-medium truncate max-w-xs">{passportFileName}</span>
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-base font-bold text-gray-700 mb-3">Upload CNIC Photo *</label>
//                 <div className="flex items-center space-x-4">
//                   <label className="cursor-pointer">
//                     <span className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md transition duration-200">Choose File</span>
//                     <input type="file" accept="image/*" required className="hidden" onChange={(e) => { setCnicFile(e.target.files[0]); setCnicFileName(e.target.files[0].name); }} />
//                   </label>
//                   <span className="text-gray-600 text-sm font-medium truncate max-w-xs">{cnicFileName}</span>
//                 </div>
//               </div>
//             </div>

//             {/* Submit */}
//             <div className="text-center pt-12">
//               <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-9 py-3 rounded-full shadow-2xl hover:scale-105 transition-all duration-300">Submit Application</button>
//             </div>

//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }


// src/pages/apply/Apply.jsx
// src/pages/apply/Apply.jsx
import React, { useState } from "react";
import { Calendar, CheckCircle } from "lucide-react";
import { useCreateEnrollmentMutation } from "../redux/slices/enrollmentApiSlice";

export default function Apply() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false); // loader state
  const [cnicFile, setCnicFile] = useState(null);
  const [passportFile, setPassportFile] = useState(null);
  const [cnicFileName, setCnicFileName] = useState("No file chosen");
  const [passportFileName, setPassportFileName] = useState("No file chosen");

  const [createEnrollment] = useCreateEnrollmentMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData();

    Array.from(form.elements).forEach((el) => {
      if (el.name && el.type !== "file") formData.append(el.name, el.value);
    });

    if (passportFile) formData.append("passportSizePhoto", passportFile);
    if (cnicFile) formData.append("cnicPhoto", cnicFile);

    try {
      setLoading(true); // start loader
      await createEnrollment(formData).unwrap();
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 8000);
      form.reset();
      setCnicFile(null);
      setPassportFile(null);
      setCnicFileName("No file chosen");
      setPassportFileName("No file chosen");
    } catch (error) {
      alert(error.data?.message || "Something went wrong");
    } finally {
      setLoading(false); // stop loader
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-cyan-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-16 text-center max-w-2xl">
          <CheckCircle className="w-32 h-32 text-green-600 mx-auto mb-8 animate-bounce" />
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Application Submitted!</h2>
          <p className="text-3xl text-gray-700 leading-relaxed">
           Your registration has been completed successfully<br />
            <span className="text-blue-600 font-bold text-4xl">NAVTTC (PMYSDP)</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-5 md:p-10 pt-12 pb-24 relative">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-t-8 border-blue-700">

        {/* Header */}
        <div className="bg-linear-to-r from-blue-700 to-blue-600 text-white px-10 py-12 text-center">
          <h1 className="text-4xl md:text-3xl font-extrabold tracking-tight">Tech Hub Systems Faisalabad</h1>
          <p className="text-xl md:text-2xl font-bold mt-5">(03 Months Government Sponsor Free Training Courses, Hi-Tech Field)</p>
          <p className="text-3xl md:text-2xl font-bold mt-5">Student Registration Form</p>
          <p className="md:text-2xl text-2xl font-extrabold mt-4 text-yellow-300 drop-shadow-2xl">NAVTTC(PMYSDP)</p>
        </div>

        {/* Form */}
        <div className="p-8 md:p-14 bg-white">
          <form onSubmit={handleSubmit} className="space-y-8">

            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">Candidate Name *</label>
                <input name="candidateName" type="text" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
              </div>
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">Father Name *</label>
                <input name="fatherName" type="text" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">CNIC/B-Form *</label>
                <input name="cnic" type="text" placeholder="3520212345671" required className="w-full px-3 py-3 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
              </div>
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">Branch *</label>
                <select name="branch" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base">
                  <option>Select Branch</option>
                  <option>Faisalabad</option>
                  <option>Shahdara</option>
                  <option>Kasur</option>
                  <option>Bahawalpur</option>
                  <option>Quetta</option>
                </select>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">Date of Birth *</label>
                <div className="relative">
                  <input name="dateOfBirth" type="date" required className="w-full px-5 py-4 pl-12 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
                  <Calendar className="absolute left-4 top-5 w-6 h-6 text-blue-600 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">Student's Phone Number *</label>
                <input name="studentPhone" type="tel" placeholder="03xx-xxxxxxx" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
              </div>
            </div>

            {/* Row 4 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">Alternative Phone Number</label>
                <input name="alternativePhone" type="tel" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
              </div>
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">E-Mail *</label>
                <input name="email" type="email" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
              </div>
            </div>

            {/* Row 5 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">Domicile</label>
                <input name="domicile" type="text" placeholder="e.g. Faisalabad" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
              </div>
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">Complete Address *</label>
                <input name="address" type="text" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
              </div>
            </div>

            {/* Row 6 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">Qualification *</label>
                <select name="educationLevel" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base">
                  <option>Select Qualification</option>
                  <option>FA</option>
                  <option>FSc</option>
                  <option>ICS</option>
                  <option>ICom</option>
                  <option>BA</option>
                  <option>BSc</option>
                  <option>BCom</option>
                  <option>BS</option>
                  <option>MSc</option>
                  <option>MCom</option>
                </select>
              </div>
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">Other Education (if any)</label>
                <input name="otherEducation" type="text" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base" />
              </div>
            </div>

            {/* Row 7 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">First Preference *</label>
                <select name="courseFirstPreference" required className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base">
                  <option>Select Course</option>
                  <option>Cloud Computing - Azure</option>
                  <option>Cloud Computing - AWS</option>
                  <option>Full Stack Development - JavaScript</option>
                  <option>Full Stack Development - MEAN</option>
                  <option>Full Stack Development - MERN</option>
                  <option>Digital Forensic & Cyber Security</option>
                  <option>Cyber Security (CEH, CHFI)</option>
                  <option>Google UX Design</option>
                  <option>Graphic Designer / UI UX Design</option>
                  <option>Advance Python Programming & Application</option>
                  <option>Advance Web Application Development</option>
                </select>
              </div>
              <div>
                <label className="block text-base font-bold text-gray-700 mb-2">Second Preference</label>
                <select name="courseSecondPreference" className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:border-blue-600 focus:outline-none text-base">
                  <option>Select Course</option>
                  <option>Cloud Computing - Azure</option>
                  <option>Cloud Computing - AWS</option>
                  <option>Full Stack Development - JavaScript</option>
                  <option>Full Stack Development - MEAN</option>
                  <option>Full Stack Development - MERN</option>
                  <option>Digital Forensic & Cyber Security</option>
                  <option>Cyber Security (CEH, CHFI)</option>
                  <option>Google UX Design</option>
                  <option>Graphic Designer / UI UX Design</option>
                  <option>Advance Python Programming & Application</option>
                  <option>Advance Web Application Development</option>
                </select>
              </div>
            </div>

            {/* Row 8: File Uploads */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <label className="block text-base font-bold text-gray-700 mb-3">Upload Passport Photo *</label>
                <div className="flex items-center space-x-4">
                  <label className="cursor-pointer">
                    <span className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md transition duration-200">Choose File</span>
                    <input type="file" accept="image/*" required className="hidden" onChange={(e) => { setPassportFile(e.target.files[0]); setPassportFileName(e.target.files[0].name); }} />
                  </label>
                  <span className="text-gray-600 text-sm font-medium truncate max-w-xs">{passportFileName}</span>
                </div>
              </div>
              <div>
                <label className="block text-base font-bold text-gray-700 mb-3">Upload CNIC Photo *</label>
                <div className="flex items-center space-x-4">
                  <label className="cursor-pointer">
                    <span className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md transition duration-200">Choose File</span>
                    <input type="file" accept="image/*" required className="hidden" onChange={(e) => { setCnicFile(e.target.files[0]); setCnicFileName(e.target.files[0].name); }} />
                  </label>
                  <span className="text-gray-600 text-sm font-medium truncate max-w-xs">{cnicFileName}</span>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="text-center pt-12">
              <button
                type="submit"
                disabled={loading}
                className={`bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl px-9 py-3 rounded-full shadow-2xl transition-all duration-300 ${loading ? "cursor-not-allowed opacity-70" : "hover:scale-105"}`}
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Submitting...</span>
                  </div>
                ) : (
                  "Submit Application"
                )}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}




