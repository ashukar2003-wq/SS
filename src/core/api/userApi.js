// src/core/api/userApi.js
import { baseApi } from './baseApi.js';

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ✅ Get all users with pagination
    getAllUsers: builder.query({
      query: ({ page = 1, limit = 10 } = {}) => ({
        url: '/user',
        method: 'GET',
        params: { page, limit },
      }),
      providesTags: ['User'],
      transformResponse: (response) => {
        console.log('User API - getAll:', response);
        if (response.status && response.result) {
          return {
            data: response.result.data,
            pagination: response.result.pagination,
            message: response.message,
            statusCode: response.statusCode,
            status: response.status
          };
        }
        return response;
      },
    }),

    //  Create User
    createUser: builder.mutation({
      query: (userData) => ({
        url: '/user',
        method: 'POST',
        body: userData,
      }),
      invalidatesTags: ['User'],
      transformResponse: (response) => {
        console.log('Create User response:', response);
        return response;
      },
    }),

    //  Update User by ID
    updateUser: builder.mutation({
      query: ({ id, ...userData }) => ({
        url: `/user/${id}`,
        method: 'PUT',
        body: userData,
      }),
      invalidatesTags: ['User'],
      transformResponse: (response) => {
        console.log('Update user response:', response);
        return response;
      },
    }),

    // Delete User by ID
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/user/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
      transformResponse: (response) => {
        console.log('Delete User response:', response);
        return response;
      },
    }),

   

    //  Get User by ID
    getUserById: builder.query({
      query: (id) => ({
        url: `/user/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'User', id }],
      transformResponse: (response) => {
        console.log('Get User by ID response:', response);
        if (response.status && response.result) {
          return {
            data: response.result.data || response.result,
            message: response.message,
            statusCode: response.statusCode,
            status: response.status
          };
        }
        return response;
      },
    }),
  }),
});

export const {
  useGetAllUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetUserByIdQuery,
  useGetAllUsersListQuery,
} = userApi;
