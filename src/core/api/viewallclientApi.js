// src/core/api/clientApi.js
import { baseApi } from './baseApi.js';

export const clientApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ✅ Get all clients with pagination
    getAllClients: builder.query({
      query: ({ page = 1, limit = 10 } = {}) => ({
        url: '/client',
        method: 'GET',
        params: { page, limit },
      }),
      providesTags: ['client'],
      transformResponse: (response) => {
        console.log('Client API - getAll:', response);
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

    //  Create client
    createClient: builder.mutation({
      query: (clientData) => ({
        url: '/client',
        method: 'POST',
        body: clientData,
      }),
      invalidatesTags: ['Client'],
      transformResponse: (response) => {
        console.log('Create client response:', response);
        return response;
      },
    }),

    //  Update client by ID
    updateClient: builder.mutation({
      query: ({ id, ...clientData }) => ({
        url: `/client/${id}`,
        method: 'PUT',
        body: clientData,
      }),
      invalidatesTags: ['Client'],
      transformResponse: (response) => {
        console.log('Update client response:', response);
        return response;
      },
    }),

    // Delete client by ID
    deleteClient: builder.mutation({
      query: (id) => ({
        url: `/client/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Client'],
      transformResponse: (response) => {
        console.log('Delete client response:', response);
        return response;
      },
    }),

    //  Get client by ID
    getClientById: builder.query({
      query: (id) => ({
        url: `/client/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Client', id }],
      transformResponse: (response) => {
        console.log('Get client by ID response:', response);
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
  useGetAllClientsQuery,
  useCreateClientMutation,
  useUpdateClientMutation,
  useDeleteClientMutation,
  useGetClientByIdQuery,
  useGetAllClientsListQuery,
} = clientApi;
