import { useCallback, useEffect, useReducer, useRef } from 'react';
import { subscribeToEvent } from '../../core/domain/DomainEvents.js';

/**
 * Base ViewModel State
 */
const initialViewModelState = {
    loading: false,
    error: null,
    data: null,
    initialized: false,
    lastUpdated: null,
    metadata: {}
};

/**
 * Base ViewModel Reducer
 */
const viewModelReducer = (state, action) => {
    switch (action.type) {
        case 'SET_LOADING':
            return {
                ...state,
                loading: action.payload,
                error: action.payload ? null : state.error // Clear error when starting new operation
            };

        case 'SET_ERROR':
            return {
                ...state,
                loading: false,
                error: action.payload
            };

        case 'SET_DATA':
            return {
                ...state,
                loading: false,
                error: null,
                data: action.payload,
                lastUpdated: new Date().toISOString(),
                initialized: true
            };

        case 'UPDATE_DATA':
            return {
                ...state,
                data: typeof action.payload === 'function'
                    ? action.payload(state.data)
                    : action.payload,
                lastUpdated: new Date().toISOString()
            };

        case 'CLEAR_ERROR':
            return {
                ...state,
                error: null
            };

        case 'RESET':
            return {
                ...initialViewModelState,
                ...action.payload
            };

        case 'SET_METADATA':
            return {
                ...state,
                metadata: {
                    ...state.metadata,
                    ...action.payload
                }
            };

        default:
            return state;
    }
};

/**
 * Base ViewModel Hook
 * Provides common functionality for all ViewModels following MVVM pattern
 * 
 * @param {Object} options - Configuration options
 * @param {Function} options.fetchData - Function to fetch initial data
 * @param {Array} options.dependencies - Dependencies for auto-refresh
 * @param {boolean} options.autoFetch - Whether to fetch data automatically on mount
 * @param {number} options.refreshInterval - Auto-refresh interval in milliseconds
 * @param {Array} options.subscribeToEvents - Domain events to subscribe to
 * @param {Function} options.onError - Custom error handler
 * @param {Function} options.onSuccess - Success callback
 * @param {Object} options.initialData - Initial data state
 * @returns {Object} ViewModel state and actions
 */
export const useBaseViewModel = (options = {}) => {
    const {
        fetchData = null,
        dependencies = [],
        autoFetch = true,
        refreshInterval = null,
        subscribeToEvents = [],
        onError = null,
        onSuccess = null,
        initialData = null,
        validateData = null,
        transformData = null
    } = options;

    // Initialize state with custom initial data
    const [state, dispatch] = useReducer(viewModelReducer, {
        ...initialViewModelState,
        data: initialData
    });

    // Refs for cleanup and preventing memory leaks
    const mountedRef = useRef(true);
    const refreshTimerRef = useRef(null);
    const eventUnsubscribersRef = useRef([]);

    /**
     * Safe dispatch that checks if component is still mounted
     */
    const safeDispatch = useCallback((action) => {
        if (mountedRef.current) {
            dispatch(action);
        }
    }, []);

    /**
     * Set loading state
     */
    const setLoading = useCallback((loading) => {
        safeDispatch({ type: 'SET_LOADING', payload: loading });
    }, [safeDispatch]);

    /**
     * Set error state
     */
    const setError = useCallback((error) => {
        const errorPayload = typeof error === 'string'
            ? { message: error, code: 'UNKNOWN_ERROR' }
            : error;

        safeDispatch({ type: 'SET_ERROR', payload: errorPayload });

        if (onError) {
            onError(errorPayload);
        }
    }, [safeDispatch, onError]);

    /**
     * Set data state with optional transformation and validation
     */
    const setData = useCallback((data) => {
        try {
            let processedData = data;

            // Apply data transformation if provided
            if (transformData && processedData !== null) {
                processedData = transformData(processedData);
            }

            // Validate data if validator provided
            if (validateData && processedData !== null) {
                const validation = validateData(processedData);
                if (!validation.isValid) {
                    throw new Error(`Data validation failed: ${validation.errors.join(', ')}`);
                }
            }

            safeDispatch({ type: 'SET_DATA', payload: processedData });

            if (onSuccess) {
                onSuccess(processedData);
            }
        } catch (error) {
            setError(error);
        }
    }, [safeDispatch, transformData, validateData, onSuccess, setError]);

    /**
     * Update existing data
     */
    const updateData = useCallback((updater) => {
        safeDispatch({ type: 'UPDATE_DATA', payload: updater });
    }, [safeDispatch]);

    /**
     * Clear error state
     */
    const clearError = useCallback(() => {
        safeDispatch({ type: 'CLEAR_ERROR' });
    }, [safeDispatch]);

    /**
     * Reset ViewModel state
     */
    const reset = useCallback((newInitialState = {}) => {
        safeDispatch({ type: 'RESET', payload: newInitialState });
    }, [safeDispatch]);

    /**
     * Set metadata
     */
    const setMetadata = useCallback((metadata) => {
        safeDispatch({ type: 'SET_METADATA', payload: metadata });
    }, [safeDispatch]);

    /**
     * Execute async operation with loading and error handling
     */
    const executeOperation = useCallback(async (operation, context = {}) => {
        if (!mountedRef.current) return null;

        try {
            setLoading(true);
            const result = await operation();

            if (mountedRef.current) {
                return result;
            }

            return null;
        } catch (error) {
            if (mountedRef.current) {
                setError({
                    message: error.message || 'Operation failed',
                    code: error.code || 'OPERATION_ERROR',
                    context
                });
            }
            throw error;
        } finally {
            if (mountedRef.current) {
                setLoading(false);
            }
        }
    }, [setLoading, setError]);

    /**
     * Refresh data
     */
    const refresh = useCallback(async () => {
        if (!fetchData || !mountedRef.current) return;

        try {
            const result = await executeOperation(fetchData, { operation: 'refresh' });
            if (result !== null) {
                setData(result);
            }
        } catch (error) {
            // Error is already handled by executeOperation
        }
    }, [fetchData, executeOperation, setData]);

    /**
     * Setup auto-refresh interval
     */
    useEffect(() => {
        if (refreshInterval && refreshInterval > 0) {
            refreshTimerRef.current = setInterval(refresh, refreshInterval);

            return () => {
                if (refreshTimerRef.current) {
                    clearInterval(refreshTimerRef.current);
                }
            };
        }
    }, [refresh, refreshInterval]);

    /**
     * Subscribe to domain events
     */
    useEffect(() => {
        const unsubscribers = subscribeToEvents.map(({ event, handler }) => {
            return subscribeToEvent(event, handler);
        });

        eventUnsubscribersRef.current = unsubscribers;

        return () => {
            unsubscribers.forEach(unsubscribe => unsubscribe());
        };
    }, [subscribeToEvents]);

    /**
     * Auto-fetch data on mount and dependency changes
     */
    useEffect(() => {
        if (autoFetch && fetchData && !state.initialized) {
            refresh();
        }
    }, [autoFetch, fetchData, state.initialized, refresh]);

    /**
     * Handle dependency changes
     */
    useEffect(() => {
        if (state.initialized && dependencies.length > 0) {
            refresh();
        }
    }, dependencies); // eslint-disable-line react-hooks/exhaustive-deps

    /**
     * Cleanup on unmount
     */
    useEffect(() => {
        return () => {
            mountedRef.current = false;

            if (refreshTimerRef.current) {
                clearInterval(refreshTimerRef.current);
            }

            eventUnsubscribersRef.current.forEach(unsubscribe => unsubscribe());
        };
    }, []);

    // Return ViewModel interface
    return {
        // State
        ...state,

        // Computed properties
        isLoading: state.loading,
        hasError: !!state.error,
        hasData: !!state.data,
        isEmpty: state.initialized && !state.data,

        // Actions
        setLoading,
        setError,
        setData,
        updateData,
        clearError,
        reset,
        setMetadata,
        refresh,
        executeOperation,

        // Utilities
        getAge: () => {
            if (!state.lastUpdated) return null;
            return Date.now() - new Date(state.lastUpdated).getTime();
        },
        isStale: (threshold = 5 * 60 * 1000) => { // 5 minutes default
            const age = state.lastUpdated ? Date.now() - new Date(state.lastUpdated).getTime() : null;
            return age !== null && age > threshold;
        }
    };
};

/**
 * Create ViewModel hook with predefined configuration
 * Useful for creating specialized ViewModel hooks
 */
export const createViewModel = (defaultOptions = {}) => {
    return (options = {}) => {
        const mergedOptions = {
            ...defaultOptions,
            ...options,
            subscribeToEvents: [
                ...(defaultOptions.subscribeToEvents || []),
                ...(options.subscribeToEvents || [])
            ]
        };

        return useBaseViewModel(mergedOptions);
    };
};
