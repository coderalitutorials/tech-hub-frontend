// import { configureStore } from "@reduxjs/toolkit";
// import { adminApi } from "./slices/adminApi";
// import { enrollmentApi } from "./slices/enrollmentApiSlice"; // import enrollment slice

// export const store = configureStore({
//   reducer: {
//     [adminApi.reducerPath]: adminApi.reducer,
//     [enrollmentApi.reducerPath]: enrollmentApi.reducer, // add enrollment reducer
//   },
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(adminApi.middleware, enrollmentApi.middleware), // add enrollment middleware
// });


// import { configureStore } from "@reduxjs/toolkit";
// import { adminApi } from "./slices/adminApi";
// import { enrollmentApi } from "./slices/enrollmentApiSlice";
// import { blogApi } from "./slices/blogApiSlice"; // ✅ import blogApi

// export const store = configureStore({
//   reducer: {
//     [adminApi.reducerPath]: adminApi.reducer,
//     [enrollmentApi.reducerPath]: enrollmentApi.reducer,
//     [blogApi.reducerPath]: blogApi.reducer, // ✅ add blogApi reducer
//   },
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(
//       adminApi.middleware,
//       enrollmentApi.middleware,
//       blogApi.middleware // ✅ add blogApi middleware
//     ),
// });




// import { configureStore } from "@reduxjs/toolkit";
// import { adminApi } from "./slices/adminApi";
// import { enrollmentApi } from "./slices/enrollmentApiSlice";
// import { blogApi } from "./slices/blogApiSlice";
// import { courseApi } from "./slices/courseApiSlice"; // ✅ import courseApi

// export const store = configureStore({
//   reducer: {
//     [adminApi.reducerPath]: adminApi.reducer,
//     [enrollmentApi.reducerPath]: enrollmentApi.reducer,
//     [blogApi.reducerPath]: blogApi.reducer,
//     [courseApi.reducerPath]: courseApi.reducer, // ✅ add courseApi reducer
//   },
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(
//       adminApi.middleware,
//       enrollmentApi.middleware,
//       blogApi.middleware,
//       courseApi.middleware // ✅ add courseApi middleware
//     ),
// });



import { configureStore } from "@reduxjs/toolkit";
import { adminApi } from "./slices/adminApi";
import { enrollmentApi } from "./slices/enrollmentApiSlice";
import { blogApi } from "./slices/blogApiSlice";
import { courseApi } from "./slices/courseApiSlice";
import { courseContentApi } from "./slices/courseContentApi"; // ✅ import CourseContentApi

export const store = configureStore({
  reducer: {
    [adminApi.reducerPath]: adminApi.reducer,
    [enrollmentApi.reducerPath]: enrollmentApi.reducer,
    [blogApi.reducerPath]: blogApi.reducer,
    [courseApi.reducerPath]: courseApi.reducer,
    [courseContentApi.reducerPath]: courseContentApi.reducer, // ✅ add CourseContentApi reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      adminApi.middleware,
      enrollmentApi.middleware,
      blogApi.middleware,
      courseApi.middleware,
      courseContentApi.middleware // ✅ add CourseContentApi middleware
    ),
});
