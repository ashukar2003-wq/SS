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
    // Migration configuration for version upgrades
    migrate: (state) => {
        // Handle migration between versions
        return Promise.resolve(state);
    },
};

// Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure the Redux store with persistence
export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // Ignore these action types for Redux Persist
                ignoredActions: [
                    FLUSH,
                    REHYDRATE,
                    PAUSE,
                    PERSIST,
                    PURGE,
                    REGISTER,
                    'persist/PERSIST',
                    'persist/REHYDRATE'
                ],
                // Ignore these field paths in all actions
                ignoredActionsPaths: ['meta.arg', 'payload.timestamp'],
                // Ignore these paths in the state
                ignoredPaths: ['items.dates'],
            },
        }).concat([
            // RTK Query middleware
            baseApi.middleware,

            // Custom middleware
            errorMiddleware,
            authMiddleware,

            // Development middleware
            ...(process.env.NODE_ENV === 'development'
                ? [performanceMiddleware]
                : []
            ),
        ]),

    devTools: process.env.NODE_ENV === 'development',
});

// Create persistor for Redux Persist
export const persistor = persistStore(store);

// Enable listener behavior for the store
setupListeners(store.dispatch);

// Export types for TypeScript (when needed)
// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;

// Default export for store
export default store;
