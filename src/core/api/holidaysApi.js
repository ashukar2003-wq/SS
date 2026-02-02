
import { baseApi } from './baseApi.js';

export const holidaysApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    //  Get all holidays with pagination
    getAllHolidays: builder.query({
      query: ({ page = 1, limit = 10 } = {}) => ({
        url: '/holidays',
        method: 'GET',
        params: { page, limit },
      }),
      providesTags: ['Holidays'],
      transformResponse: (response) => {
        console.log('Holidays API - getAll:', response);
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

    //  Create holidays
    createHolidays: builder.mutation({
      query: (holidaysData) => ({
        url: '/holidays',
        method: 'POST',
        body: holidaysData,
      }),
      invalidatesTags: ['Holidays'],
      transformResponse: (response) => {
        console.log('Create holidays response:', response);
        return response;
      },
    }),

    //  Update holidays by ID
    updateHolidays: builder.mutation({
      query: ({ id, ...holidaysData }) => ({
        url: `/holidays/${id}`,
        method: 'PUT',
        body: holidaysData,
      }),
      invalidatesTags: ['Holidays'],
      transformResponse: (response) => {
        console.log('Update holidays response:', response);
        return response;
      },
    }),

    // Delete holidays by ID
    deleteHolidays: builder.mutation({
      query: (id) => ({
        url: `/holidays/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Holidays'],
      transformResponse: (response) => {
        console.log('Delete holidays response:', response);
        return response;
      },
    }),

    //  Get holidays by ID
    getHolidaysById: builder.query({
      query: (id) => ({
        url: `/holidays/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Holidays', id }],
      transformResponse: (response) => {
        console.log('GeHolidays by ID response:', response);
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
  useGetAllHolidaysQuery,
  useCreateHolidaysMutation,
  useUpdateHolidaysMutation,
  useDeleteHolidaysMutation,
  useGetHolidaysByIdQuery,
} = holidaysApi;
