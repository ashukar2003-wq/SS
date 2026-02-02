import { baseApi } from './baseApi.js';

export const insuranceparticularApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ✅ Get all insurance particulars with pagination
    getAllInsuranceParticulars: builder.query({
      query: ({ page = 1, limit = 10 } = {}) => ({
        url: '/insurance-particular',
        method: 'GET',
        params: { page, limit },
      }),
      providesTags: ['InsuranceParticular'],
      transformResponse: (response) => {
        console.log('InsuranceParticular API - getAll:', response);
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

    // Create insurance particular
    createInsuranceParticular: builder.mutation({
      query: (insuranceParticularData) => ({
        url: '/insurance-particular',
        method: 'POST',
        body: insuranceParticularData,
      }),
      invalidatesTags: ['InsuranceParticular'],
      transformResponse: (response) => {
        console.log('Create InsuranceParticular response:', response);
        return response;
      },
    }),

    // Update insurance particular by ID
    updateInsuranceParticular: builder.mutation({
      query: ({ id, ...insuranceParticularData }) => ({
        url: `/insurance-particular/${id}`,
        method: 'PUT',
        body: insuranceParticularData,
      }),
      invalidatesTags: ['InsuranceParticular'],
      transformResponse: (response) => {
        console.log('Update InsuranceParticular response:', response);
        return response;
      },
    }),

    // Delete insurance particular by ID
    deleteInsuranceParticular: builder.mutation({
      query: (id) => ({
        url: `/insurance-particular/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['InsuranceParticular'],
      transformResponse: (response) => {
        console.log('Delete InsuranceParticular response:', response);
        return response;
      },
    }),

    // Get insurance particular by ID
    getInsuranceParticularById: builder.query({
      query: (id) => ({
        url: `/insurance-particular/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'InsuranceParticular', id }],
      transformResponse: (response) => {
        console.log('Get InsuranceParticular by ID response:', response);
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

    // Get all insurance particulars as a list (no pagination)
    getAllInsuranceParticularsList: builder.query({
      query: () => ({ url: '/insurance-particular/list', method: 'GET' }),
      providesTags: ['InsuranceParticular'],
      transformResponse: (response) => {
        console.log('InsuranceParticular list response:', response);
        if (response.status && response.result) {
          return response.result.data || response.result;
        }
        return response;
      },
    }),
  }),
});

export const {
  useGetAllInsuranceParticularsQuery,
  useCreateInsuranceParticularMutation,
  useUpdateInsuranceParticularMutation,
  useDeleteInsuranceParticularMutation,
  useGetInsuranceParticularByIdQuery,
  useGetAllInsuranceParticularsListQuery,
} = insuranceparticularApi;



