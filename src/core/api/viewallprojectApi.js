import { baseApi } from "./baseApi.js";

export const viewallprojectApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllViewallproject: builder.query({
      query: ({ page = 1, limit = 10 } = {}) => ({
        url: "/viewallproject",
        method: "GET",
        params: { page, limit },
      }),
      providesTags: ["Viewallproject"],
      transformResponse: (response) => {
        if (response?.status && response?.result) {
          return {
            data: response.result.data || [],
            pagination: response.result.pagination || {},
            message: response.message || "",
          };
        }
        return { data: [], pagination: {}, message: "Unexpected response" };
      },
    }),

    createViewallproject: builder.mutation({
      query: (data) => ({
        url: "/viewallproject",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Viewallproject"],
    }),

    updateViewallproject: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/viewallproject/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Viewallproject"],
    }),

    deleteViewallproject: builder.mutation({
      query: (id) => ({
        url: `/viewallproject/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Viewallproject"],
    }),

    getViewallprojectById: builder.query({
      query: (id) => ({
        url: `/viewallproject/${id}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Viewallproject", id }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetAllViewallprojectQuery,
  useCreateViewallprojectMutation,
  useUpdateViewallprojectMutation,
  useDeleteViewallprojectMutation,
  useGetViewallprojectByIdQuery,
} = viewallprojectApi;
