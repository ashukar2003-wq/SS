import { persistor } from '../../app/store.js';

/**
 * Utility functions for managing Redux Persist state
 */

/**
 * Clear all persisted state (useful for logout)
 */
export const clearPersistedState = async () => {
    try {
        await persistor.purge();
        console.log('Persisted state cleared successfully');
    } catch (error) {
        console.error('Failed to clear persisted state:', error);
    }
};

/**
 * Get persisted state information
 */
export const getPersistedStateInfo = () => {
    try {
        const persistedData = localStorage.getItem('persist:hms-root');
        if (!persistedData) {
            return { exists: false, size: 0 };
        }

        const data = JSON.parse(persistedData);
        const size = new Blob([persistedData]).size;

        return {
            exists: true,
            size,
            sizeFormatted: formatBytes(size),
            keys: Object.keys(data),
            lastModified: new Date().toISOString(), // Approximation
        };
    } catch (error) {
        console.error('Failed to get persisted state info:', error);
        return { exists: false, error: error.message };
    }
};

/**
 * Check if persistence is working
 */
export const testPersistence = async () => {
    try {
        const testKey = 'test-persistence';
        const testValue = { timestamp: Date.now() };

        // Try to save
        localStorage.setItem(testKey, JSON.stringify(testValue));

        // Try to retrieve
        const retrieved = localStorage.getItem(testKey);
        const parsed = JSON.parse(retrieved);

        // Clean up
        localStorage.removeItem(testKey);

        return {
            success: true,
            supported: true,
            roundTrip: parsed.timestamp === testValue.timestamp,
        };
    } catch (error) {
        return {
            success: false,
            supported: false,
            error: error.message,
        };
    }
};

/**
 * Force rehydration from persisted state
 */
export const forceRehydrate = async () => {
    try {
        await persistor.persist();
        console.log('Forced rehydration completed');
    } catch (error) {
        console.error('Failed to force rehydration:', error);
    }
};

/**
 * Get the current persist state
 */
export const getPersistState = (state) => {
    return state._persist || null;
};

/**
 * Check if state is fully rehydrated
 */
export const isStateRehydrated = (state) => {
    const persistState = getPersistState(state);
    return persistState ? persistState.rehydrated : false;
};

/**
 * Format bytes to human readable format
 */
const formatBytes = (bytes, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

/**
 * Debug utilities for development
 */
export const debugPersistence = () => {
    if (process.env.NODE_ENV === 'development') {
        const info = getPersistedStateInfo();
        const testResult = testPersistence();

        console.group('🔍 Redux Persist Debug Info');
        console.log('Persisted State Info:', info);
        console.log('Persistence Test:', testResult);
        console.log('Persistor State:', persistor.getState());
        console.groupEnd();

        return { info, testResult };
    }
};

/**
 * Migration utilities (for future schema changes)
 */
export const migratePersistedState = (state, version) => {
    // Future migrations can be added here
    switch (version) {
        case 1:
            // Migration logic for version 1
            return state;
        default:
            return state;
    }
};

/**
 * Health check for persistence system
 */
export const persistenceHealthCheck = () => {
    const checks = {
        localStorageAvailable: (() => {
            try {
                const test = '__test__';
                localStorage.setItem(test, test);
                localStorage.removeItem(test);
                return true;
            } catch {
                return false;
            }
        })(),
        persistorExists: !!persistor,
        persistedDataExists: !!localStorage.getItem('persist:hms-root'),
    };

    const isHealthy = Object.values(checks).every(Boolean);

    return {
        isHealthy,
        checks,
        summary: isHealthy
            ? '✅ Persistence system is healthy'
            : '⚠️ Persistence system has issues',
    };
};
