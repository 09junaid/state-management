import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
const baseUrl='http://localhost:8080/'
export const adminApi=createApi({
  reducerPath:'admin',
  baseQuery:fetchBaseQuery({
    baseUrl:baseUrl
  }),
  endpoints:(builder)=>({
    getAdminAccount:builder.query({
      query:()=>`accounts`,
      providesTags:['accounts']
    }),
    addAccount:builder.mutation({
      query:(data)=>({
        url:`accounts`,
        method:'POST',
        body:data
      }),
      invalidatesTags:['accounts']
    }),
    deleteAccount:builder.mutation({
      query:(id)=>({
        url:`accounts/${id}`,
        method:'DELETE'
      }),
      invalidatesTags:['accounts']
    })
  }),
})

export const {useGetAdminAccountQuery,useAddAccountMutation,useDeleteAccountMutation}=adminApi