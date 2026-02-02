import { baseApi } from './baseApi.js';

export const organizationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrgHierarchy: builder.query({
      query: () => ({
        url: '/organization-details',
        method: 'GET',
      }),
      transformResponse: (response) => (response.status && Array.isArray(response.result)) ? response.result : [],
      providesTags: ['OrgHierarchy'],
    }),
  }),
});
export const { useGetOrgHierarchyQuery } = organizationApi;
