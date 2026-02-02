import { baseApi } from './baseApi.js';

export const subcontractorsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ✅ Get all subcontractors with pagination
    getAllSubcontractors: builder.query({
      query: ({ page = 1, limit = 10 } = {}) => ({
        url: "/subcontractors",
        method: "GET",
        params: { page, limit },
      }),
      providesTags: ["Subcontractors"],
      transformResponse: (response) => {
        console.log("Subcontractors API - getAll:", response);
        if (response?.status && response?.result) {
          return {
            data: response.result.data || [],
            pagination: response.result.pagination || {},
            message: response.message || "",
            statusCode: response.statusCode || null,
            status: response.status,
          };
        }
        return {
          data: [],
          pagination: {},
          message: "Unexpected response format",
          statusCode: null,
          status: false,
        };
      },
    }),

    // ✅ Create subcontractor
    createSubcontractors: builder.mutation({
      query: (subcontractorsData) => ({
        url: "/subcontractors",
        method: "POST",
        body: subcontractorsData,
      }),
      invalidatesTags: ["Subcontractors"],
      transformResponse: (response) => {
        console.log("Create subcontractors response:", response);
        return response;
      },
    }),

    // ✅ Update subcontractor
    updateSubcontractors: builder.mutation({
      query: ({ id, ...subcontractorsData }) => ({
        url: `/subcontractors/${id}`,
        method: "PUT",
        body: subcontractorsData,
      }),
      invalidatesTags: ["Subcontractors"],
      transformResponse: (response) => {
        console.log("Update Subcontractors response:", response);
        return response;
      },
    }),

    // ✅ Delete subcontractor
    deleteSubcontractors: builder.mutation({
      query: (id) => ({
        url: `/subcontractors/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Subcontractors"],
      transformResponse: (response) => {
        console.log("Delete Subcontractors response:", response);
        return response;
      },
    }),

    // ✅ Get subcontractor by ID
    getSubcontractorsById: builder.query({
      query: (id) => ({
        url: `/subcontractors/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Subcontractors", id }],
      transformResponse: (response) => {
        console.log("Get Subcontractors by ID response:", response);
        if (response?.status && response?.result) {
          return {
            data: response.result.data || response.result || {},
            message: response.message || "",
            statusCode: response.statusCode || null,
            status: response.status,
          };
        }
        return {
          data: {},
          message: "Unexpected response format",
          statusCode: null,
          status: false,
        };
      },
    }),

    // ✅ Get master subcontractors for dropdown
    getMasterSubcontractors: builder.query({
      query: ({ query = "" } = {}) => ({
        url: "/subcontractors",
        method: "GET",
        params: {
          type: "subcontractors",
          field_name: "subcontractors_name",
          query,
        },
      }),
      transformResponse: (response) => {
        console.log("Master Subcontractors dropdown response:", response);
        if (response?.status && response?.result) {
          return response.result.data || response.result || [];
        }
        return [];
      },
    }),

    // ✅ Get units dropdown
    getUnits: builder.query({
      query: () => ({
        url: "/dropdown",
        method: "GET",
        params: { type: "units" },
      }),
      transformResponse: (response) => {
        console.log("Units dropdown response:", response);
        if (response?.status && response?.result) {
          return response.result.data || response.result || [];
        }
        return [];
      },
    }),
  }),
});

export const {
  useGetAllSubcontractorsQuery,
  useCreateSubcontractorsMutation,
  useUpdateSubcontractorsMutation,
  useDeleteSubcontractorsMutation,
  useGetSubcontractorsByIdQuery,
  useGetMasterSubcontractorsQuery,
  useGetUnitsQuery,
} = subcontractorsApi;
