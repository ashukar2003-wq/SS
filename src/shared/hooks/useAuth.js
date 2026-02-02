import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    useChangePasswordMutation,
    useLoginMutation,
    // useLogoutMutation,
    useRefreshTokenMutation,
    useRequestPasswordResetMutation,
    useResetPasswordMutation,
    useVerifyOtpMutation,
} from '../../core/api/authApi.js';
import { LoginCredentials, OtpVerification } from '../../core/models/Auth.js';
import { AuthRepository } from '../../core/repositories/AuthRepository.js';
import { AuthService } from '../../core/services/AuthService.js';
import { store } from '../../core/store/index.js';
import {
    clearError,
    logout,
    selectAuth,
    selectAuthError,
    selectIsAuthenticated,
    selectIsLoading,
    selectLoginResponse,
    selectLoginTime,
    selectPermissions,
    selectRoles,
    selectSessionId,
    selectTokenExpiry,
    selectUser,
    setError,
    setInitialized,
    setLoading
} from '../../core/store/slices/authSlice.js';
// import { getSessionSummary, isSessionValid } from '../utils/authPersistUtils.js';
// import { getSessionSummary, isSessionValid } from '../utils/authPersistUtils.js';
import { clearPersistedAuth, getSessionSummary, isSessionValid } from '../utils/authPersistUtils.js';


/**
 * Enhanced Authentication ViewModel
 * Provides comprehensive auth functionality with proper error handling and persistence
 * Following the MVVM pattern, this is a ViewModel that connects View components
 * with Model/Repository layers
 */
export const useAuth = () => {
    const dispatch = useDispatch();

    // Selectors - Get state from Redux store
    const auth = useSelector(selectAuth);
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const isLoading = useSelector(selectIsLoading);
    const error = useSelector(selectAuthError);
    const user = useSelector(selectUser);
    const permissions = useSelector(selectPermissions);
    const roles = useSelector(selectRoles);

    // Persisted login response selectors
    const loginResponse = useSelector(selectLoginResponse);
    const loginTime = useSelector(selectLoginTime);
    const tokenExpiry = useSelector(selectTokenExpiry);
    const sessionId = useSelector(selectSessionId);

    // RTK Query mutations - Data access layer
    const [loginMutation] = useLoginMutation();
    // const [logoutMutation] = useLogoutMutation();
    const [refreshTokenMutation] = useRefreshTokenMutation();
    const [requestPasswordResetMutation] = useRequestPasswordResetMutation();
    const [verifyOtpMutation] = useVerifyOtpMutation();
    const [resetPasswordMutation] = useResetPasswordMutation();
    const [changePasswordMutation] = useChangePasswordMutation();

    // Create Repository instance with API services
    // This follows the Repository pattern for data access
    const authRepository = new AuthRepository({
        login: loginMutation,
        // logout: logoutMutation,
        refreshToken: refreshTokenMutation,
        requestPasswordReset: requestPasswordResetMutation,
        verifyOtp: verifyOtpMutation,
        resetPassword: resetPasswordMutation,
        changePassword: changePasswordMutation,
    });

    // Create Service instance with Repository
    // This follows the Service pattern for business logic
    const authService = new AuthService(authRepository);

    // Initialize auth on app start or rehydration
    const initializeAuth = useCallback(async () => {
        // Skip initialization if user is already authenticated (from persist rehydration)
        if (isAuthenticated && user) {
            dispatch(setInitialized(true));
            return;
        }

        // Skip initialization if there's an ongoing login/logout operation
        if (isLoading && auth.isInitialized === false) {
            // Wait for current operation to complete before initializing
            return;
        }

        dispatch(setLoading(true));

        try {
            // Check if we have a persisted auth state (from Redux Persist)
            const authState = store.getState().auth;

            if (authState.token && authState.isAuthenticated) {
                // We have persisted auth state, it's valid from login response
                // No need to refetch user as we have all data from login
                console.log('🔐 Auth restored from persisted state');
            } else if (isAuthenticated) {
                // If state shows authenticated but no token, logout
                dispatch(logout());
            }
        } catch (error) {
            console.error('Auth initialization failed:', error);
            // Clear invalid auth state
            dispatch(logout());
        } finally {
            dispatch(setLoading(false));
            dispatch(setInitialized(true));
        }
    }, [dispatch, isAuthenticated, user, isLoading, auth.isInitialized]);

    /**
     * Login function - part of the public ViewModel API
     * Handles login flow using the service layer
     * 
     * @param {string} email - The email or email
     * @param {string} password - The password
     * @param {boolean} rememberMe - Whether to remember the session
     * @returns {Promise<Object>} Login result
     */
    const login = useCallback(async (email, password, rememberMe = false) => {
        dispatch(setLoading(true));
        dispatch(clearError());

        try {
            // Create credentials model
            const credentials = new LoginCredentials(email, password, rememberMe);

            // Use service layer for business logic
            const result = await authService.authenticateUser(credentials);

            if (result.success) {
                // Don't dispatch setLoading(false) here as the API response handler will manage the state
                return {
                    success: true,
                    user: result.data.user,
                    message: 'Login successful'
                };
            } else {
                dispatch(setError(result.error));
                dispatch(setLoading(false)); // Only set loading false on error
                return {
                    success: false,
                    error: result.error
                };
            }
        } catch (error) {
            const errorMessage = error.message || 'Login failed';
            dispatch(setError(errorMessage));
            dispatch(setLoading(false)); // Only set loading false on error
            return {
                success: false,
                error: errorMessage
            };
        }
        // Remove the finally block that was setting setLoading(false) unconditionally
    }, [dispatch, authService]);

    /**
     * Logout function - part of the public ViewModel API
     * Handles logout flow using the service layer
     * 
     * @returns {Promise<void>}
     */
   const handleLogout = useCallback(async () => {
        dispatch(setLoading(true));

        try {
            // Use service layer for business logic (cleanup session data)
            // const result = await authService.logoutUser();

            if (result.success) {
                // Clear Redux state
                dispatch(logout());
                // Also clear all persisted auth data
                clearPersistedAuth();
            }
        } catch (error) {
            console.warn('Logout cleanup failed:', error);
            // Clear local state anyway - logout should always succeed locally
            dispatch(logout());
            clearPersistedAuth();
        } finally {
            dispatch(setLoading(false));
        }
    }, [dispatch, authService]);

    // Request password reset
    const requestPasswordReset = useCallback(async (email) => {
        dispatch(setLoading(true));
        dispatch(clearError());

        try {
            const result = await authService.requestPasswordReset(email);

            if (result.success) {
                return { success: true };
            } else {
                dispatch(setError(result.error));
                return { success: false, error: result.error };
            }
        } catch (error) {
            const errorMessage = error.message || 'Password reset request failed';
            dispatch(setError(errorMessage));
            return { success: false, error: errorMessage };
        } finally {
            dispatch(setLoading(false));
        }
    }, [dispatch, authService]);

    // Verify OTP
    const verifyOtp = useCallback(async (email, otp) => {
        dispatch(setLoading(true));
        dispatch(clearError());

        try {
            const verification = new OtpVerification(email, otp);
            const result = await authRepository.verifyOtp(verification);

            return { success: true, resetToken: result.resetToken };
        } catch (error) {
            const errorMessage = error.message || 'OTP verification failed';
            dispatch(setError(errorMessage));
            return { success: false, error: errorMessage };
        } finally {
            dispatch(setLoading(false));
        }
    }, [dispatch, authRepository]);

    // Reset password
    const resetPassword = useCallback(async (token, newPassword) => {
        dispatch(setLoading(true));
        dispatch(clearError());

        try {
            await authRepository.resetPassword(token, newPassword);

            return { success: true };
        } catch (error) {
            const errorMessage = error.message || 'Password reset failed';
            dispatch(setError(errorMessage));
            return { success: false, error: errorMessage };
        } finally {
            dispatch(setLoading(false));
        }
    }, [dispatch, authRepository]);

    // Change password
    const changePassword = useCallback(async (currentPassword, newPassword) => {
        dispatch(setLoading(true));
        dispatch(clearError());

        try {
            await authRepository.changePassword(currentPassword, newPassword);

            return { success: true };
        } catch (error) {
            const errorMessage = error.message || 'Password change failed';
            dispatch(setError(errorMessage));
            return { success: false, error: errorMessage };
        } finally {
            dispatch(setLoading(false));
        }
    }, [dispatch, authRepository]);

    // Permission check helpers
    const hasPermission = useCallback((permission) => {
        return permissions.includes(permission);
    }, [permissions]);

    const hasRole = useCallback((role) => {
        return roles.some(userRole => userRole.name === role);
    }, [roles]);

    const hasAnyRole = useCallback((roleList) => {
        return roleList.some(role => roles.some(userRole => userRole.name === role));
    }, [roles]);

    const hasAllRoles = useCallback((roleList) => {
        return roleList.every(role => roles.some(userRole => userRole.name === role));
    }, [roles]);

    // Clear error
    const clearAuthError = useCallback(() => {
        dispatch(clearError());
    }, [dispatch]);

    // Initialize auth on mount
    useEffect(() => {
        if (!auth.isInitialized) {
            initializeAuth();
        }
    }, [auth.isInitialized, initializeAuth]);

    // Return public interface
    return {
        // State
        auth,
        user,
        isAuthenticated,
        isLoading,
        error,
        permissions,
        roles,

        // Persisted session data
        loginResponse,
        loginTime,
        tokenExpiry,
        sessionId,
        sessionValid: isSessionValid(),
        sessionSummary: getSessionSummary(),

        // Actions
        login,
        logout: handleLogout,
        requestPasswordReset,
        verifyOtp,
        resetPassword,
        changePassword,
        clearError: clearAuthError,

        // Permission helpers
        hasPermission,
        hasRole,
        hasAnyRole,
        hasAllRoles,

        // Repository access (for advanced usage)
        authRepository,
    };
};
