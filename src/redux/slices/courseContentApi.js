// src/redux/slices/courseContentApi.js
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// export const courseContentApi = createApi({
//   reducerPath: "courseContentApi",
//   baseQuery: fetchBaseQuery({
//     baseUrl: "http://localhost:5000/api/courses/content",
//     prepareHeaders: (headers) => {
//       // Admin token for protected routes
//       const token = localStorage.getItem("adminToken"); // Ensure adminToken is saved on login
//       if (token) {
//         headers.set("Authorization", `Bearer ${token}`);
//       }
//       return headers;
//     },
//   }),
//   tagTypes: ["CourseContent"],
//   endpoints: (builder) => ({
//     getCourseContent: builder.query({
//       query: (courseId) => `${courseId}`,
//       providesTags: ["CourseContent"],
//     }),
//     createWeek: builder.mutation({
//       query: ({ courseId, weekTitle }) => ({
//         url: `${courseId}/week`,
//         method: "POST",
//         body: { weekTitle },
//       }),
//       invalidatesTags: ["CourseContent"],
//     }),
//     updateWeek: builder.mutation({
//       query: ({ courseId, weekId, weekTitle }) => ({
//         url: `${courseId}/week/${weekId}`,
//         method: "PUT",
//         body: { weekTitle },
//       }),
//       invalidatesTags: ["CourseContent"],
//     }),
//     deleteWeek: builder.mutation({
//       query: ({ courseId, weekId }) => ({
//         url: `${courseId}/week/${weekId}`,
//         method: "DELETE",
//       }),
//       invalidatesTags: ["CourseContent"],
//     }),
//     addDay: builder.mutation({
//       query: ({ courseId, weekId, title }) => ({
//         url: `${courseId}/week/${weekId}/day`,
//         method: "POST",
//         body: { title },
//       }),
//       invalidatesTags: ["CourseContent"],
//     }),
//     updateDay: builder.mutation({
//       query: ({ courseId, weekId, dayId, title }) => ({
//         url: `${courseId}/week/${weekId}/day/${dayId}`,
//         method: "PUT",
//         body: { title },
//       }),
//       invalidatesTags: ["CourseContent"],
//     }),
//     deleteDay: builder.mutation({
//       query: ({ courseId, weekId, dayId }) => ({
//         url: `${courseId}/week/${weekId}/day/${dayId}`,
//         method: "DELETE",
//       }),
//       invalidatesTags: ["CourseContent"],
//     }),
//   }),
// });

// export const {
//   useGetCourseContentQuery,
//   useCreateWeekMutation,
//   useUpdateWeekMutation,
//   useDeleteWeekMutation,
//   useAddDayMutation,
//   useUpdateDayMutation,
//   useDeleteDayMutation,
// } = courseContentApi;

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const courseContentApi = createApi({
  reducerPath: "courseContentApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://tech-hub-backend-pi.vercel.app/api/courses/content",
    prepareHeaders: (headers) => {
      // Admin token for protected routes
      const token = localStorage.getItem("adminToken"); 
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["CourseContent"],
  endpoints: (builder) => ({
    // Get course content
    getCourseContent: builder.query({
      query: (courseId) => `${courseId}`,
      providesTags: ["CourseContent"],
    }),

    // Update course info (trainerName & courseTitle)
    updateCourseContent: builder.mutation({
      query: ({ courseId, trainerName, courseTitle }) => ({
        url: `${courseId}`,
        method: "PATCH",
        body: { trainerName, courseTitle },
      }),
      invalidatesTags: ["CourseContent"],
    }),

    // Week CRUD
    createWeek: builder.mutation({
      query: ({ courseId, weekTitle }) => ({
        url: `${courseId}/week`,
        method: "POST",
        body: { weekTitle },
      }),
      invalidatesTags: ["CourseContent"],
    }),
    updateWeek: builder.mutation({
      query: ({ courseId, weekId, weekTitle }) => ({
        url: `${courseId}/week/${weekId}`,
        method: "PUT",
        body: { weekTitle },
      }),
      invalidatesTags: ["CourseContent"],
    }),
    deleteWeek: builder.mutation({
      query: ({ courseId, weekId }) => ({
        url: `${courseId}/week/${weekId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["CourseContent"],
    }),

    // Day CRUD
    addDay: builder.mutation({
      query: ({ courseId, weekId, title, description }) => ({
        url: `${courseId}/week/${weekId}/day`,
        method: "POST",
        body: { title, description },
      }),
      invalidatesTags: ["CourseContent"],
    }),
    updateDay: builder.mutation({
      query: ({ courseId, weekId, dayId, title, description }) => ({
        url: `${courseId}/week/${weekId}/day/${dayId}`,
        method: "PUT",
        body: { title, description },
      }),
      invalidatesTags: ["CourseContent"],
    }),
    deleteDay: builder.mutation({
      query: ({ courseId, weekId, dayId }) => ({
        url: `${courseId}/week/${weekId}/day/${dayId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["CourseContent"],
    }),
  }),
});

export const {
  useGetCourseContentQuery,
  useUpdateCourseContentMutation, // now available
  useCreateWeekMutation,
  useUpdateWeekMutation,
  useDeleteWeekMutation,
  useAddDayMutation,
  useUpdateDayMutation,
  useDeleteDayMutation,
} = courseContentApi;
