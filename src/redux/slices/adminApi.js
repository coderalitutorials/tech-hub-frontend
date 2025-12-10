// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// export const adminApi = createApi({
//   reducerPath: "adminApi",
//   baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000/api" }),
//   endpoints: (builder) => ({
//     loginAdmin: builder.mutation({
//       query: (credentials) => ({
//         url: "/admin/login",
//         method: "POST",
//         body: credentials,
//       }),
//     }),
//     signupAdmin: builder.mutation({
//       query: (data) => ({
//         url: "/admin/register",
//         method: "POST",
//         body: data,
//       }),
//     }),
//   }),
// });

// export const { useLoginAdminMutation, useSignupAdminMutation } = adminApi;

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const adminApi = createApi({
  reducerPath: "adminApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://tech-hub-backend-pi.vercel.app/api" }),
  endpoints: (builder) => ({
    loginAdmin: builder.mutation({
      query: (credentials) => ({
        url: "/admin/login",
        method: "POST",
        body: credentials,
      }),
    }),
    signupAdmin: builder.mutation({
      query: (data) => ({
        url: "/admin/register",
        method: "POST",
        body: data,
      }),
    }),
    getAdminRole: builder.query({
      query: () => ({
        url: "/admin/me",
        method: "GET",
        // Authorization header required
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      }),
    }),
  }),
});

export const {
  useLoginAdminMutation,
  useSignupAdminMutation,
  useGetAdminRoleQuery,
} = adminApi;
