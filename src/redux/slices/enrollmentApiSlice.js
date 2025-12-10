import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const enrollmentApi = createApi({
  reducerPath: "enrollmentApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://tech-hub-backend-pi.vercel.app/api/enrollments",
    prepareHeaders: (headers, { getState }) => {
      // Assume token is saved in localStorage after admin login
      const token = localStorage.getItem("adminToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Enrollments"],
  endpoints: (builder) => ({
    getEnrollments: builder.query({
      query: () => "/",
      providesTags: ["Enrollments"],
    }),
    createEnrollment: builder.mutation({
      query: (formData) => ({
        url: "/",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Enrollments"],
    }),
    deleteEnrollment: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Enrollments"],
    }),
  }),
});

export const {
  useGetEnrollmentsQuery,
  useCreateEnrollmentMutation,
  useDeleteEnrollmentMutation,
} = enrollmentApi;
