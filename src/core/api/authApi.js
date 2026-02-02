import { baseApi } from './baseApi.js';

export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Login endpoint
        login: builder.mutation({
            query: (credentials) => {
                console.log('Login request payload:', credentials);
                return {
                    url: '/user/login',
                    method: 'POST',
                    body: credentials,
                };
            },
            invalidatesTags: ['Auth', 'User'],
            transformResponse: (response) => {
                console.log('Login response:', response);
                if (response.status && response.result) {
                    const transformed = {
                        token: response.result.authToken,
                        user: response.result.user,
                        message: response.message,
                        statusCode: response.statusCode,
                        status: response.status,
                        result: response.result
                    };
                    console.log('Transformed login response:', transformed);
                    return transformed;
                }
                return response;
            },
        }),

        // Logout endpoint
        logout: builder.mutation({
            query: () => {
                console.log('Logout request triggered');
                return {
                    url: '/auth/logout',
                    method: 'POST',
                };
            },
            invalidatesTags: ['Auth', 'User'],
            onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
                console.log('Logout mutation started');
                try {
                    await queryFulfilled;
                    console.log('Logout successful');
                } catch (error) {
                    console.error('Logout error:', error);
                } finally {
                    dispatch(authApi.util.resetApiState());
                }
            },
        }),

        // Refresh token endpoint
        refreshToken: builder.mutation({
            query: (refreshToken) => {
                console.log('Refreshing token with:', refreshToken);
                return {
                    url: '/auth/refresh',
                    method: 'POST',
                    body: { refreshToken },
                };
            },
            transformResponse: (response) => {
                console.log('Refresh token response:', response);
                return response;
            },
        }),

        // Request password reset
        requestPasswordReset: builder.mutation({
            query: (email) => {
                console.log('Requesting password reset for:', email);
                return {
                    url: '/auth/forgot-password',
                    method: 'POST',
                    body: { email },
                };
            },
        }),

        // Verify OTP
        verifyOtp: builder.mutation({
            query: ({ email, otp }) => {
                console.log(`Verifying OTP for ${email} with code ${otp}`);
                return {
                    url: '/auth/verify-otp',
                    method: 'POST',
                    body: { email, otp },
                };
            },
        }),

        // Reset password
        resetPassword: builder.mutation({
            query: ({ token, password }) => {
                console.log('Resetting password with token:', token);
                return {
                    url: '/auth/reset-password',
                    method: 'POST',
                    body: { token, password },
                };
            },
        }),

        // Register new user
        register: builder.mutation({
            query: (userData) => {
                console.log('Registering new user with data:', userData);
                return {
                    url: '/auth/register',
                    method: 'POST',
                    body: userData,
                };
            },
        }),

        // Change password
        changePassword: builder.mutation({
            query: ({ currentPassword, newPassword }) => {
                console.log('Changing password');
                return {
                    url: '/auth/change-password',
                    method: 'POST',
                    body: { currentPassword, newPassword },
                };
            },
        }),
    }),
});

export const {
    useLoginMutation,
    // useLogoutMutation,
    useRefreshTokenMutation,
    useRequestPasswordResetMutation,
    useVerifyOtpMutation,
    useResetPasswordMutation,
    useRegisterMutation,
    useChangePasswordMutation,
} = authApi;
