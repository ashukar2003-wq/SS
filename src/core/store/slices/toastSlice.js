import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    toasts: []
};

const toastSlice = createSlice({
    name: 'toast',
    initialState,
    reducers: {
        addToast: (state, action) => {
            const id = action.payload.id || (Date.now() + Math.random());
            const toast = {
                id,
                type: 'info',
                autoClose: true,
                duration: 5000,
                position: 'top-right',
                showIcon: true,
                showProgress: true,
                ...action.payload,
                id // Ensure ID is always set correctly
            };
            state.toasts.push(toast);
        },
        removeToast: (state, action) => {
            state.toasts = state.toasts.filter(toast => toast.id !== action.payload);
        },
        removeAllToasts: (state) => {
            state.toasts = [];
        },
        updateToast: (state, action) => {
            const { id, ...updates } = action.payload;
            const toastIndex = state.toasts.findIndex(toast => toast.id === id);
            if (toastIndex !== -1) {
                state.toasts[toastIndex] = { ...state.toasts[toastIndex], ...updates };
            }
        }
    }
});

export const { addToast, removeToast, removeAllToasts, updateToast } = toastSlice.actions;

// Selectors
export const selectToasts = (state) => state.toast.toasts;
export const selectToastById = (id) => (state) =>
    state.toast.toasts.find(toast => toast.id === id);

export default toastSlice.reducer;
