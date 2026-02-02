import { baseApi } from './baseApi.js';

/**
 * Dashboard API endpoints
 * Provides CRUD operations for dashboard-related data
 */
export const dashboardApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // Get dashboard statistics
        getDashboardStats: builder.query({
            query: () => ({
                url: '/dashboard/stats',
                method: 'GET',
            }),
            providesTags: ['Dashboard', 'Stats'],
            transformResponse: (response) => {
                if (response.status && response.result) {
                    return response.result;
                }
                return response;
            },
        }),

        // Get recent activities
        getRecentActivities: builder.query({
            query: ({ limit = 10, ...params } = {}) => ({
                url: '/dashboard/activities',
                method: 'GET',
                params: { limit, ...params },
            }),
            providesTags: ['Dashboard', 'Activities'],
            transformResponse: (response) => {
                if (response.status && response.result) {
                    return response.result;
                }
                return response;
            },
        }),

        // Get upcoming appointments
        getUpcomingAppointments: builder.query({
            query: ({ limit = 5, ...params } = {}) => ({
                url: '/dashboard/appointments',
                method: 'GET',
                params: { limit, ...params },
            }),
            providesTags: ['Dashboard', 'Appointments'],
            transformResponse: (response) => {
                if (response.status && response.result) {
                    return response.result;
                }
                return response;
            },
        }),

        // Get emergency alerts
        getEmergencyAlerts: builder.query({
            query: ({ limit = 10, priority = 'all' } = {}) => ({
                url: '/dashboard/emergencies',
                method: 'GET',
                params: { limit, priority },
            }),
            providesTags: ['Dashboard', 'Emergencies'],
            transformResponse: (response) => {
                if (response.status && response.result) {
                    return response.result;
                }
                return response;
            },
        }),

        // Get hospital occupancy data
        getHospitalOccupancy: builder.query({
            query: () => ({
                url: '/dashboard/occupancy',
                method: 'GET',
            }),
            providesTags: ['Dashboard', 'Occupancy'],
            transformResponse: (response) => {
                if (response.status && response.result) {
                    return response.result;
                }
                return response;
            },
        }),

        // Refresh dashboard data (invalidates all dashboard caches)
        refreshDashboard: builder.mutation({
            query: () => ({
                url: '/dashboard/refresh',
                method: 'POST',
            }),
            invalidatesTags: ['Dashboard'],
        }),
    }),
});

// Export hooks for use in components and ViewModels
export const {
    useGetDashboardStatsQuery,
    useGetRecentActivitiesQuery,
    useGetUpcomingAppointmentsQuery,
    useGetEmergencyAlertsQuery,
    useGetHospitalOccupancyQuery,
    useRefreshDashboardMutation,
    useLazyGetDashboardStatsQuery,
    useLazyGetRecentActivitiesQuery,
    useLazyGetUpcomingAppointmentsQuery,
    useLazyGetEmergencyAlertsQuery,
    useLazyGetHospitalOccupancyQuery,
} = dashboardApi;
