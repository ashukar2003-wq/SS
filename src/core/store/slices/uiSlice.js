import { createSlice } from '@reduxjs/toolkit';

/**
 * UI state slice for managing global UI concerns
 * Handles modals, notifications, loading states, etc.
 */
const initialState = {
    // Notification system
    notifications: [],

    // Modal system
    modals: {
        isOpen: false,
        type: null,
        data: null,
    },

    // Loading states
    globalLoading: false,
    pageLoading: false,

    // Navigation state
    sidebarOpen: true,
    sidebarCollapsed: false,

    // Theme and UI preferences
    theme: 'light',

    // Error boundaries
    hasError: false,
    errorInfo: null,

    // Breadcrumbs
    breadcrumbs: [],

    // Page title
    pageTitle: 'Dashboard',
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        // Notification actions
        showNotification: (state, action) => {
            const notification = {
                id: Date.now() + Math.random(),
                timestamp: new Date().toISOString(),
                ...action.payload,
            };
            state.notifications.push(notification);
        },

        hideNotification: (state, action) => {
            state.notifications = state.notifications.filter(
                notification => notification.id !== action.payload
            );
        },

        clearNotifications: (state) => {
            state.notifications = [];
        },

        // Modal actions
        openModal: (state, action) => {
            const { type, data } = action.payload;
            state.modals.isOpen = true;
            state.modals.type = type;
            state.modals.data = data;
        },

        closeModal: (state) => {
            state.modals.isOpen = false;
            state.modals.type = null;
            state.modals.data = null;
        },

        // Loading actions
        setGlobalLoading: (state, action) => {
            state.globalLoading = action.payload;
        },

        setPageLoading: (state, action) => {
            state.pageLoading = action.payload;
        },

        // Sidebar actions
        toggleSidebar: (state) => {
            state.sidebarOpen = !state.sidebarOpen;
        },

        setSidebarOpen: (state, action) => {
            state.sidebarOpen = action.payload;
        },

        toggleSidebarCollapsed: (state) => {
            state.sidebarCollapsed = !state.sidebarCollapsed;
        },

        setSidebarCollapsed: (state, action) => {
            state.sidebarCollapsed = action.payload;
        },

        // Theme actions
        setTheme: (state, action) => {
            state.theme = action.payload;
        },

        toggleTheme: (state) => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
        },

        // Error boundary actions
        setError: (state, action) => {
            state.hasError = true;
            state.errorInfo = action.payload;
        },

        clearError: (state) => {
            state.hasError = false;
            state.errorInfo = null;
        },

        // Breadcrumb actions
        setBreadcrumbs: (state, action) => {
            state.breadcrumbs = action.payload;
        },

        addBreadcrumb: (state, action) => {
            state.breadcrumbs.push(action.payload);
        },

        removeBreadcrumb: (state, action) => {
            state.breadcrumbs = state.breadcrumbs.filter(
                (_, index) => index !== action.payload
            );
        },

        clearBreadcrumbs: (state) => {
            state.breadcrumbs = [];
        },

        // Page title
        setPageTitle: (state, action) => {
            state.pageTitle = action.payload;
        },
    },
});

// Selectors
export const selectNotifications = (state) => state.ui.notifications;
export const selectModals = (state) => state.ui.modals;
export const selectGlobalLoading = (state) => state.ui.globalLoading;
export const selectPageLoading = (state) => state.ui.pageLoading;
export const selectSidebarOpen = (state) => state.ui.sidebarOpen;
export const selectSidebarCollapsed = (state) => state.ui.sidebarCollapsed;
export const selectTheme = (state) => state.ui.theme;
export const selectHasError = (state) => state.ui.hasError;
export const selectErrorInfo = (state) => state.ui.errorInfo;
export const selectBreadcrumbs = (state) => state.ui.breadcrumbs;
export const selectPageTitle = (state) => state.ui.pageTitle;

// Export actions
export const {
    showNotification,
    hideNotification,
    clearNotifications,
    openModal,
    closeModal,
    setGlobalLoading,
    setPageLoading,
    toggleSidebar,
    setSidebarOpen,
    toggleSidebarCollapsed,
    setSidebarCollapsed,
    setTheme,
    toggleTheme,
    setError,
    clearError,
    setBreadcrumbs,
    addBreadcrumb,
    removeBreadcrumb,
    clearBreadcrumbs,
    setPageTitle,
} = uiSlice.actions;

export default uiSlice.reducer;
