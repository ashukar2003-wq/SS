import { createSlice } from '@reduxjs/toolkit';
import { authApi } from '../../api/authApi.js';
import { AuthState } from '../../models/Auth.js';

const initialState = AuthState.initial().toPlainObject();

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        // Synchronous actions
        setCredentials: (state, action) => {
            const {
                user,
                token,
                refreshToken,
                expiresIn,
                loginTime,
                sessionId,
                loginResponse // Store the complete login response
            } = action.payload;

            // Extract user roles and permissions if user data is available
            let roles = [];
            let permissions = [];

            if (user?.userRoles) {
                roles = user.userRoles.map(userRole => ({
                    id: userRole.role.id,
                    name: userRole.role.name,
                    displayName: userRole.role.displayName,
                    description: userRole.role.description,
                    level: userRole.role.level,
                    isSystem: userRole.role.isSystem,
                    isActive: userRole.isActive
                }));

                permissions = user.userRoles
                    .filter(userRole => userRole.isActive)
                    .map(userRole => userRole.role.name);
            }

            state.user = {
                ...user,
                roles: roles,
                permissions: permissions
            };
            state.token = token;
            state.refreshToken = refreshToken;
            state.isAuthenticated = true;
            state.error = null;
            state.permissions = permissions;
            state.roles = roles;

            // Store additional login response data for persistence
            state.loginResponse = loginResponse || action.payload;
            state.expiresIn = expiresIn;
            state.loginTime = loginTime || Date.now();
            state.sessionId = sessionId || user?.id;
        },

        logout: (state) => {
            state.user = null;
            state.token = null;
            state.refreshToken = null;
            state.isAuthenticated = false;
            state.permissions = [];
            state.roles = [];
            state.error = null;
            state.loginResponse = null;
            state.expiresIn = null;
            state.loginTime = null;
            state.sessionId = null;
            // Redux Persist will handle clearing persisted data
        },

        clearError: (state) => {
            state.error = null;
        },

        setLoading: (state, action) => {
            state.isLoading = action.payload;
        },

        setError: (state, action) => {
            state.error = action.payload;
        },

        setInitialized: (state, action) => {
            state.isInitialized = action.payload;
        },

        updateUser: (state, action) => {
            if (state.user) {
                state.user = { ...state.user, ...action.payload };
                // Update user in stored login response as well
                if (state.loginResponse) {
                    state.loginResponse.user = { ...state.loginResponse.user, ...action.payload };
                }
            }
        },

        // Initialize from persisted state (Redux Persist handles this automatically)
        initializeAuth: (state) => {
            // This action is now mainly for triggering initialization logic
            // The actual state restoration is handled by Redux Persist rehydration
            // Can be used to set initialization flags or trigger side effects
            state.isInitialized = true;
        },

        // Action to restore complete auth state from persisted data
        restoreAuthState: (state, action) => {
            const { loginResponse } = action.payload;
            if (loginResponse) {
                const { user, token, refreshToken, expiresIn, loginTime, sessionId } = loginResponse;
                state.user = user;
                state.token = token;
                state.refreshToken = refreshToken;
                state.isAuthenticated = true;
                state.permissions = user?.permissions || [];
                state.loginResponse = loginResponse;
                state.expiresIn = expiresIn;
                state.loginTime = loginTime;
                state.sessionId = sessionId;
            }
        },
    },
    extraReducers: (builder) => {
        builder
            // Login
            .addMatcher(authApi.endpoints.login.matchPending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addMatcher(authApi.endpoints.login.matchFulfilled, (state, action) => {
                const loginResponse = action.payload;
                const { user, token, result } = loginResponse;

                console.log('🔐 Login successful, processing response:', loginResponse);

                // Extract user roles and permissions from the response
                const userRoles = user?.userRoles || [];
                const roles = userRoles.map(userRole => ({
                    id: userRole.role.id,
                    name: userRole.role.name,
                    displayName: userRole.role.displayName,
                    description: userRole.role.description,
                    level: userRole.role.level,
                    isSystem: userRole.role.isSystem,
                    isActive: userRole.isActive
                }));

                // Extract permissions (you may need to adjust this based on your permission structure)
                const permissions = userRoles
                    .filter(userRole => userRole.isActive)
                    .map(userRole => userRole.role.name);

                state.user = {
                    ...user,
                    roles: roles,
                    permissions: permissions
                };
                state.token = token;
                state.refreshToken = null; // No refresh token in current response
                state.isAuthenticated = true;
                state.isLoading = false;
                state.error = null;
                state.permissions = permissions;
                state.roles = roles;

                // Store complete login response for persistence
                state.loginResponse = loginResponse;
                state.expiresIn = null; // Not provided in current response
                state.loginTime = Date.now();
                state.sessionId = user?.id; // Using user ID as session identifier

                console.log('🔐 Auth state updated:', {
                    isAuthenticated: state.isAuthenticated,
                    hasToken: !!state.token,
                    userId: state.user?.id,
                    userRoles: state.roles,
                    permissions: state.permissions,
                    loginTime: new Date(state.loginTime).toLocaleTimeString()
                });
            })
            .addMatcher(authApi.endpoints.login.matchRejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error.message || 'Login failed';
                state.isAuthenticated = false;
                // Clear any stored login response on failed login
                state.loginResponse = null;
                state.expiresIn = null;
                state.loginTime = null;
                state.sessionId = null;
            })

            // Logout
            .addMatcher(authApi.endpoints.logout.matchFulfilled, (state) => {
                state.user = null;
                state.token = null;
                state.refreshToken = null;
                state.isAuthenticated = false;
                state.permissions = [];
                state.roles = [];
                state.error = null;
            })

            // Refresh token
            .addMatcher(authApi.endpoints.refreshToken.matchFulfilled, (state, action) => {
                const { token, refreshToken } = action.payload;
                state.token = token;
                if (refreshToken) {
                    state.refreshToken = refreshToken;
                }
            })
            .addMatcher(authApi.endpoints.refreshToken.matchRejected, (state) => {
                // Refresh failed, logout user
                state.user = null;
                state.token = null;
                state.refreshToken = null;
                state.isAuthenticated = false;
                state.permissions = [];
                state.roles = [];
                state.loginResponse = null;
                state.expiresIn = null;
                state.loginTime = null;
                state.sessionId = null;
                // Redux Persist will handle clearing persisted data
            });
    },
});

export const {
    setCredentials,
    logout,
    clearError,
    setLoading,
    setError,
    setInitialized,
    updateUser,
    initializeAuth,
    restoreAuthState,
} = authSlice.actions;

// Selectors
export const selectAuth = (state) => state.auth;
export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectIsLoading = (state) => state.auth.isLoading;
export const selectAuthError = (state) => state.auth.error;
export const selectAuthToken = (state) => state.auth.token;
export const selectUserPermissions = (state) => state.auth.permissions;
export const selectUser = (state) => state.auth.user;
export const selectPermissions = (state) => state.auth.permissions;
export const selectRoles = (state) => state.auth.roles || [];

// Login response selectors
export const selectLoginResponse = (state) => state.auth.loginResponse;
export const selectLoginTime = (state) => state.auth.loginTime;
export const selectTokenExpiry = (state) => state.auth.expiresIn;
export const selectSessionId = (state) => state.auth.sessionId;

// Complex selectors
export const selectUserRole = (state) => state.auth.user?.role;
export const selectUserFullName = (state) => state.auth.user?.fullName;
export const selectUserInitials = (state) => state.auth.user?.initials;

export const selectHasPermission = (permission) => (state) =>
    state.auth.permissions.includes(permission);

export const selectHasRole = (...roles) => (state) =>
    roles.includes(state.auth.user?.role);

export const selectCanAccess = (requiredPermissions = [], requiredRoles = []) => (state) => {
    const userPermissions = state.auth.permissions;
    const userRole = state.auth.user?.role;

    const hasPermission = requiredPermissions.length === 0 ||
        requiredPermissions.some(permission => userPermissions.includes(permission));

    const hasRole = requiredRoles.length === 0 ||
        requiredRoles.includes(userRole);

    return hasPermission && hasRole;
};

export default authSlice.reducer;
