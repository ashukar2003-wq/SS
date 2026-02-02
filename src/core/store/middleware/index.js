import { isRejectedWithValue } from '@reduxjs/toolkit';
import { logout } from '../slices/authSlice.js';

/**
 * Authentication middleware for handling auth state changes
 * Works with Redux Persist for proper state persistence
 */
export const authMiddleware = (store) => (next) => (action) => {
    const result = next(action);

    // Handle auth state changes
    if (action.type?.startsWith('auth/')) {
        // Redux Persist automatically handles persistence
        // Optional: Log auth state changes in development
        if (process.env.NODE_ENV === 'development') {
            const authState = store.getState().auth;
            console.log(`🔐 Auth action: ${action.type}`, {
                isAuthenticated: authState.isAuthenticated,
                hasToken: !!authState.token,
                userId: authState.user?.id
            });
        }
    }

    // Handle Redux Persist rehydration
    if (action.type === 'persist/REHYDRATE') {
        const persistedAuth = action.payload?.auth;

        if (persistedAuth && process.env.NODE_ENV === 'development') {
            console.log('🔄 Auth state rehydrated from persistence', {
                isAuthenticated: persistedAuth.isAuthenticated,
                hasToken: !!persistedAuth.token,
                loginTime: persistedAuth.loginTime ? new Date(persistedAuth.loginTime).toLocaleString() : null
            });
        }
    }

    return result;
};

/**
 * Enhanced RTK Query error handling middleware
 * Handles API errors and dispatches appropriate actions
 */
export const errorMiddleware = (store) => (next) => (action) => {
    // Handle RTK Query rejected actions
    if (isRejectedWithValue(action) || action.type?.endsWith('/rejected')) {
        const error = action.payload || action.error;

        // Handle specific error types
        if (error?.status === 401) {
            // Unauthorized - logout user
            store.dispatch(logout());
            store.dispatch({
                type: 'ui/showNotification',
                payload: {
                    type: 'error',
                    message: 'Session expired. Please login again.',
                },
            });
        } else if (error?.status === 403) {
            // Forbidden - show permission error
            store.dispatch({
                type: 'ui/showNotification',
                payload: {
                    type: 'error',
                    message: 'Access denied. You don\'t have permission.',
                },
            });
        } else if (error?.status >= 500) {
            // Server error - show generic error
            store.dispatch({
                type: 'ui/showNotification',
                payload: {
                    type: 'error',
                    message: 'Server error occurred. Please try again later.',
                },
            });
        }

        // Log error for debugging
        if (process.env.NODE_ENV === 'development') {
            console.error('🚨 API Error:', {
                action: action.type,
                error,
                timestamp: new Date().toISOString(),
            });
        }
    }

    return next(action);
};

/**
 * Performance monitoring middleware (development only)
 * Logs slow actions and monitors state size
 */
export const performanceMiddleware = (store) => (next) => (action) => {
    if (process.env.NODE_ENV !== 'development') {
        return next(action);
    }

    const start = performance.now();
    const result = next(action);
    const end = performance.now();

    const duration = end - start;

    // Log slow actions
    if (duration > 100) {
        console.warn(`🐌 Slow action detected: ${action.type} took ${duration.toFixed(2)}ms`);
    }

    // Log large state changes periodically
    if (Math.random() < 0.1) { // Only check 10% of the time to avoid performance impact
        const state = store.getState();
        const stateSize = JSON.stringify(state).length;

        if (stateSize > 1000000) { // 1MB
            console.warn(`📦 Large state detected: ${(stateSize / 1000000).toFixed(2)}MB`);
        }
    }

    return result;
};

/**
 * Action logger middleware (development only)
 * Logs all dispatched actions with state changes
 */
export const actionLogger = (store) => (next) => (action) => {
    if (process.env.NODE_ENV !== 'development') {
        return next(action);
    }

    // Skip logging for frequent actions to reduce noise
    const skipActions = [
        'persist/PERSIST',
        'persist/REHYDRATE',
        '@@redux-form',
        'ui/updateCursor',
    ];

    if (skipActions.some(skip => action.type.includes(skip))) {
        return next(action);
    }

    console.group(`🎬 Action: ${action.type}`);
    console.log('📥 Previous State:', store.getState());
    console.log('⚡ Action:', action);

    const result = next(action);

    console.log('📤 Next State:', store.getState());
    console.groupEnd();

    return result;
};
