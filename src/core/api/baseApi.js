import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

/**
 * Base query with authentication and automatic token refresh
 */
const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://88.222.245.178:3500/sg/v1',
    prepareHeaders: (headers, { getState }) => {
        // Get the token from auth state
        const token = getState()?.auth?.token;

        if (token) {
            headers.set('authorization', `Bearer ${token}`);
        }

        headers.set('content-type', 'application/json');
        return headers;
    },
});

/**
 * Enhanced base query with automatic token refresh and error handling
 */
const baseQueryWithReauth = async (args, api, extraOptions) => {
    let result = await baseQuery(args, api, extraOptions);

    // Handle 401 unauthorized responses
    if (result.error && result.error.status === 401) {
        const authState = api.getState()?.auth;
        const refreshToken = authState?.refreshToken;

        if (refreshToken) {
            // Try to refresh the token
            const refreshResult = await baseQuery({
                url: '/auth/refresh',
                method: 'POST',
                body: { refreshToken },
            }, api, extraOptions);

            if (refreshResult.data) {
                // Dynamically import the action to avoid circular dependency
                const { setCredentials } = await import('../store/slices/authSlice.js');

                // Store the new token using the proper action creator
                api.dispatch(setCredentials({
                    ...authState,
                    token: refreshResult.data.token,
                    refreshToken: refreshResult.data.refreshToken || refreshToken,
                    loginTime: Date.now(),
                }));

                // Retry the original query with new token
                result = await baseQuery(args, api, extraOptions);
            } else {
                // Dynamically import the action to avoid circular dependency
                const { logout } = await import('../store/slices/authSlice.js');

                // Refresh failed, logout user
                api.dispatch(logout());
            }
        } else {
            // Dynamically import the action to avoid circular dependency
            const { logout } = await import('../store/slices/authSlice.js');

            // No refresh token, logout user
            api.dispatch(logout());
        }
    }

    return result;
};

/**
 * Base API instance with common configuration
 * All feature APIs should extend this
 */
export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery: baseQueryWithReauth,
    tagTypes: [
        'Auth',
        'User',
        'Dashboard',
        'Notification',
    ],
    endpoints: () => ({}),
    keepUnusedDataFor: 60, // Keep cached data for 60 seconds
    refetchOnMountOrArgChange: 30, // Refetch if data is older than 30 seconds
    refetchOnFocus: true,
    refetchOnReconnect: true,
});

export default baseApi;
