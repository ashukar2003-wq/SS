/**
 * Authentication Persistence Utilities
 * Helper functions for working with persisted login response data
 */

import {
    restoreAuthState,
    selectAuthToken,
    selectIsAuthenticated,
    selectLoginResponse,
    selectLoginTime,
    selectSessionId,
    selectTokenExpiry
} from '../../core/store/slices/authSlice.js';
import { store } from '../../core/store/store.js';

/**
 * Get the complete persisted login response
 * @returns {Object|null} The stored login response or null
 */
export const getPersistedLoginResponse = () => {
    const state = store.getState();
    return selectLoginResponse(state);
};

/**
 * Get login session information
 * @returns {Object} Session info including login time, token expiry, and session ID
 */
export const getLoginSessionInfo = () => {
    const state = store.getState();
    return {
        loginTime: selectLoginTime(state),
        expiresIn: selectTokenExpiry(state),
        sessionId: selectSessionId(state),
        isAuthenticated: selectIsAuthenticated(state),
        token: selectAuthToken(state),
    };
};

/**
 * Check if the current session is still valid based on expiry time
 * @returns {boolean} True if session is valid, false otherwise
 */
export const isSessionValid = () => {
    const sessionInfo = getLoginSessionInfo();

    if (!sessionInfo.isAuthenticated || !sessionInfo.token) {
        return false;
    }

    // If no expiry time is set, assume session is valid
    if (!sessionInfo.expiresIn || !sessionInfo.loginTime) {
        return true;
    }

    const currentTime = Date.now();
    const expiryTime = sessionInfo.loginTime + (sessionInfo.expiresIn * 1000); // Convert to milliseconds

    return currentTime < expiryTime;
};

/**
 * Get time remaining until token expiry
 * @returns {number} Milliseconds until expiry, or null if no expiry set
 */
export const getTimeUntilExpiry = () => {
    const sessionInfo = getLoginSessionInfo();

    if (!sessionInfo.expiresIn || !sessionInfo.loginTime) {
        return null;
    }

    const currentTime = Date.now();
    const expiryTime = sessionInfo.loginTime + (sessionInfo.expiresIn * 1000);

    return Math.max(0, expiryTime - currentTime);
};

/**
 * Check if token is close to expiry (within 5 minutes)
 * @returns {boolean} True if token expires soon
 */
export const isTokenExpiringSoon = () => {
    const timeUntilExpiry = getTimeUntilExpiry();

    if (timeUntilExpiry === null) {
        return false;
    }

    const fiveMinutes = 5 * 60 * 1000; // 5 minutes in milliseconds
    return timeUntilExpiry <= fiveMinutes;
};

/**
 * Restore authentication state from persisted login response
 * Useful for manual rehydration or recovery scenarios
 * @param {Object} loginResponse - The login response to restore
 */
export const restoreAuthFromLoginResponse = (loginResponse) => {
    if (!loginResponse) {
        console.warn('No login response provided for restoration');
        return;
    }

    store.dispatch(restoreAuthState({ loginResponse }));
};

/**
 * Get formatted session summary for debugging
 * @returns {Object} Human-readable session information
 */
export const getSessionSummary = () => {
    const sessionInfo = getLoginSessionInfo();
    const loginResponse = getPersistedLoginResponse();

    return {
        isAuthenticated: sessionInfo.isAuthenticated,
        hasToken: !!sessionInfo.token,
        loginTime: sessionInfo.loginTime ? new Date(sessionInfo.loginTime).toLocaleString() : null,
        expiresIn: sessionInfo.expiresIn ? `${sessionInfo.expiresIn} seconds` : 'No expiry set',
        sessionId: sessionInfo.sessionId || 'No session ID',
        isValid: isSessionValid(),
        timeUntilExpiry: getTimeUntilExpiry(),
        expiringSoon: isTokenExpiringSoon(),
        userEmail: loginResponse?.user?.email || 'Unknown',
        userRole: loginResponse?.user?.role || 'Unknown',
    };
};

/**
 * Clear persisted authentication data
 * Note: This will trigger a logout through Redux Persist
 */
export const clearPersistedAuth = () => {
    store.dispatch({ type: 'auth/logout' });
};

/**
 * Monitor session expiry and automatically refresh if needed
 * @param {Function} onExpiry - Callback when session expires
 * @param {Function} onRefreshNeeded - Callback when refresh is needed
 */
export const monitorSession = (onExpiry, onRefreshNeeded) => {
    const checkSession = () => {
        if (!isSessionValid()) {
            onExpiry?.();
            return;
        }

        if (isTokenExpiringSoon()) {
            onRefreshNeeded?.();
        }
    };

    // Check immediately
    checkSession();

    // Set up periodic checks every minute
    const interval = setInterval(checkSession, 60000);

    // Return cleanup function
    return () => clearInterval(interval);
};

/**
 * Debug helper to log current persisted state
 */
export const debugPersistedAuth = () => {
    console.group('🔐 Persisted Auth Debug Info');
    console.log('Session Summary:', getSessionSummary());
    console.log('Login Response:', getPersistedLoginResponse());
    console.log('Session Info:', getLoginSessionInfo());
    console.groupEnd();
};

export default {
    getPersistedLoginResponse,
    getLoginSessionInfo,
    isSessionValid,
    getTimeUntilExpiry,
    isTokenExpiringSoon,
    restoreAuthFromLoginResponse,
    getSessionSummary,
    clearPersistedAuth,
    monitorSession,
    debugPersistedAuth,
};
