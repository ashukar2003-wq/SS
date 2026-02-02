/**
 * usePersistedAuth Hook
 * React hook for accessing and managing persisted authentication data
 */

import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import {
    selectAuthToken,
    selectIsAuthenticated,
    selectLoginResponse,
    selectLoginTime,
    selectSessionId,
    selectTokenExpiry,
    selectUser
} from '../../core/store/slices/authSlice.js';
import {
    getTimeUntilExpiry,
    isSessionValid,
    isTokenExpiringSoon,
    monitorSession
} from '../utils/authPersistUtils.js';

/**
 * Hook for accessing persisted authentication data
 * @returns {Object} Persisted auth data and utilities
 */
export const usePersistedAuth = () => {
    const [sessionMonitor, setSessionMonitor] = useState(null);

    // Select persisted auth data from Redux store
    const loginResponse = useSelector(selectLoginResponse);
    const loginTime = useSelector(selectLoginTime);
    const expiresIn = useSelector(selectTokenExpiry);
    const sessionId = useSelector(selectSessionId);
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const token = useSelector(selectAuthToken);
    const user = useSelector(selectUser);

    // Computed values
    const sessionValid = isSessionValid();
    const timeUntilExpiry = getTimeUntilExpiry();
    const expiringSoon = isTokenExpiringSoon();

    // Format login time for display
    const formattedLoginTime = loginTime ? new Date(loginTime).toLocaleString() : null;

    // Format time until expiry for display
    const formattedTimeUntilExpiry = useCallback(() => {
        if (!timeUntilExpiry) return null;

        const hours = Math.floor(timeUntilExpiry / (1000 * 60 * 60));
        const minutes = Math.floor((timeUntilExpiry % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeUntilExpiry % (1000 * 60)) / 1000);

        if (hours > 0) {
            return `${hours}h ${minutes}m`;
        } else if (minutes > 0) {
            return `${minutes}m ${seconds}s`;
        } else {
            return `${seconds}s`;
        }
    }, [timeUntilExpiry]);

    // Monitor session with callbacks
    const startSessionMonitoring = useCallback((onExpiry, onRefreshNeeded) => {
        if (sessionMonitor) {
            sessionMonitor(); // Clean up existing monitor
        }

        const cleanup = monitorSession(onExpiry, onRefreshNeeded);
        setSessionMonitor(() => cleanup);

        return cleanup;
    }, [sessionMonitor]);

    // Stop session monitoring
    const stopSessionMonitoring = useCallback(() => {
        if (sessionMonitor) {
            sessionMonitor();
            setSessionMonitor(null);
        }
    }, [sessionMonitor]);

    // Clean up monitor on unmount
    useEffect(() => {
        return () => {
            if (sessionMonitor) {
                sessionMonitor();
            }
        };
    }, [sessionMonitor]);

    return {
        // Raw persisted data
        loginResponse,
        loginTime,
        expiresIn,
        sessionId,
        token,
        user,

        // Authentication status
        isAuthenticated,
        sessionValid,
        expiringSoon,

        // Formatted data for display
        formattedLoginTime,
        formattedTimeUntilExpiry: formattedTimeUntilExpiry(),
        timeUntilExpiry,

        // Session monitoring
        startSessionMonitoring,
        stopSessionMonitoring,

        // User-friendly session info
        sessionInfo: {
            isLoggedIn: isAuthenticated && sessionValid,
            userName: user?.firstName || user?.username || 'Unknown',
            userEmail: user?.email || 'Unknown',
            userRole: user?.role || 'Unknown',
            loginTime: formattedLoginTime,
            expiryTime: formattedTimeUntilExpiry(),
            needsRefresh: expiringSoon,
            sessionId: sessionId || 'Unknown',
        }
    };
};

/**
 * Hook specifically for session expiry warnings
 * @param {number} warningMinutes - Minutes before expiry to show warning (default: 5)
 * @returns {Object} Warning state and controls
 */
export const useSessionExpiryWarning = (warningMinutes = 5) => {
    const [showWarning, setShowWarning] = useState(false);
    const [dismissed, setDismissed] = useState(false);
    const { expiringSoon, timeUntilExpiry, isAuthenticated } = usePersistedAuth();

    useEffect(() => {
        if (!isAuthenticated) {
            setShowWarning(false);
            setDismissed(false);
            return;
        }

        if (expiringSoon && !dismissed) {
            setShowWarning(true);
        } else {
            setShowWarning(false);
        }
    }, [expiringSoon, dismissed, isAuthenticated]);

    const dismissWarning = useCallback(() => {
        setDismissed(true);
        setShowWarning(false);
    }, []);

    const resetWarning = useCallback(() => {
        setDismissed(false);
    }, []);

    return {
        showWarning,
        timeUntilExpiry,
        dismissWarning,
        resetWarning,
    };
};

/**
 * Hook for debugging persisted auth state
 * Only use in development
 */
export const useAuthDebug = () => {
    const persistedAuth = usePersistedAuth();

    const debugInfo = {
        ...persistedAuth,
        timestamp: new Date().toISOString(),
    };

    const logDebugInfo = useCallback(() => {
        console.group('🔐 Persisted Auth Debug');
        console.table(debugInfo);
        console.groupEnd();
    }, [debugInfo]);

    // Only return debug functions in development
    if (process.env.NODE_ENV === 'development') {
        return {
            debugInfo,
            logDebugInfo,
        };
    }

    return {};
};

export default usePersistedAuth;
