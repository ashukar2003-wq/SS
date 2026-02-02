import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import {
    FLUSH,
    PAUSE,
    PERSIST,
    persistReducer,
    persistStore,
    PURGE,
    REGISTER,
    REHYDRATE,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import { baseApi } from '../api/baseApi.js';
import {
    authMiddleware,
    errorMiddleware,
    performanceMiddleware
} from './middleware/index.js';
import rootReducer from './rootReducer.js';

// Redux Persist configuration
const persistConfig = {
    key: 'statusgear-root',
    storage,
    version: 1,
    // Whitelist specific reducers to persist
    whitelist: ['auth'], // Only persist auth state
    // Blacklist API cache (we don't want to persist RTK Query cache)
    blacklist: [baseApi.reducerPath],
    // Transform functions for serialization/deserialization
    transforms: [
        // Custom transform to clean sensitive data if needed
        {
            in: (inboundState, key) => {
                if (key === 'auth') {
                    // Remove sensitive fields that shouldn't be persisted
                    const { error, isLoading, ...persistedState } = inboundState;
                    return persistedState;
                }
                return inboundState;
            },
            out: (outboundState, key) => {
                if (key === 'auth') {
                    // Add default values for non-persisted fields
                    return {
                        ...outboundState,
                        isLoading: false,
                        error: null,
                        isInitialized: false, // Force re-initialization on app start
                    };
                }
                return outboundState;
            },
        },
    ],
};

// Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

/**
 * Configure the Redux store with enhanced middleware and persistence
 */
export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // Ignore these action types for RTK Query and Redux Persist
                ignoredActions: [
                    FLUSH,
                    REHYDRATE,
                    PAUSE,
                    PERSIST,
                    PURGE,
                    REGISTER,
                    'api/executeQuery/pending',
                    'api/executeQuery/fulfilled',
                    'api/executeQuery/rejected',
                ],
                // Ignore these field paths in all actions
                ignoredActionsPaths: ['meta.arg', 'payload.timestamp'],
                // Ignore these paths in the state
                ignoredPaths: ['api.queries', 'api.mutations', '_persist'],
            },
        }).concat([
            // RTK Query middleware (must be first)
            baseApi.middleware,

            // Custom middleware
            authMiddleware,
            errorMiddleware,

            // Development middleware
            ...(process.env.NODE_ENV === 'development'
                ? [performanceMiddleware]
                : []
            ),
        ]),

    // Enable Redux DevTools in development
    devTools: process.env.NODE_ENV === 'development',
});

// Create persistor
export const persistor = persistStore(store);

// Enable RTK Query refetch behaviors
setupListeners(store.dispatch);

// Export persistor for use in app root
export default store;
