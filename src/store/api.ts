"use client";

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "https://fairhaven-backend.vercel.app/api";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      if (typeof window !== "undefined") {
        const token = localStorage.getItem("fhmr_token");
        if (token) headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    }
  }),
  tagTypes: ["Resource", "Settings"],
  endpoints: (builder) => ({
    list: builder.query<any, { resource: string; params?: string }>({
      query: ({ resource, params }) => `/${resource}${params ? `?${params}` : ""}`,
      providesTags: ["Resource"]
    }),
    detail: builder.query<any, { resource: string; slug: string }>({
      query: ({ resource, slug }) => `/${resource}/${slug}`,
      providesTags: ["Resource"]
    }),
    settings: builder.query<any, void>({ query: () => "/settings", providesTags: ["Settings"] }),
    login: builder.mutation<any, { email: string; password: string }>({ query: (body) => ({ url: "/auth/login", method: "POST", body }) }),
    create: builder.mutation<any, { resource: string; body: any }>({
      query: ({ resource, body }) => ({ url: `/${resource}`, method: "POST", body }),
      invalidatesTags: ["Resource", "Settings"]
    }),
    update: builder.mutation<any, { resource: string; id: string; body: any }>({
      query: ({ resource, id, body }) => ({ url: `/${resource}/${id}`, method: "PUT", body }),
      invalidatesTags: ["Resource", "Settings"]
    }),
    remove: builder.mutation<any, { resource: string; id: string }>({
      query: ({ resource, id }) => ({ url: `/${resource}/${id}`, method: "DELETE" }),
      invalidatesTags: ["Resource"]
    }),
    submitContact: builder.mutation<any, any>({ query: (body) => ({ url: "/contact", method: "POST", body }) }),
    submitAppointment: builder.mutation<any, any>({ query: (body) => ({ url: "/appointments", method: "POST", body }) }),
    analytics: builder.query<any, void>({ query: () => "/analytics/overview" })
  })
});

export const {
  useListQuery,
  useDetailQuery,
  useSettingsQuery,
  useLoginMutation,
  useCreateMutation,
  useUpdateMutation,
  useRemoveMutation,
  useSubmitContactMutation,
  useSubmitAppointmentMutation,
  useAnalyticsQuery
} = api;

