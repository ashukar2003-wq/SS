import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToast, removeAllToasts, removeToast, selectToasts } from '../../core/store/slices/toastSlice.js';

/**
 * Redux-based hook for managing toast notifications
 * 
 * @returns {object} Toast management functions and state
 */
export const useToast = () => {
    const dispatch = useDispatch();
    const toasts = useSelector(selectToasts);

    const showToast = useCallback((toastData) => {
        const id = Date.now() + Math.random();
        const toastWithId = { ...toastData, id };

        dispatch(addToast(toastWithId));

        // Auto remove if autoClose is enabled
        if (toastData.autoClose !== false) {
            const duration = toastData.duration || 5000;
            setTimeout(() => {
                dispatch(removeToast(id));
            }, duration);
        }

        return id;
    }, [dispatch]);

    const hideToast = useCallback((id) => {
        dispatch(removeToast(id));
    }, [dispatch]);

    const hideAllToasts = useCallback(() => {
        dispatch(removeAllToasts());
    }, [dispatch]);

    // Convenience methods for different toast types
    const showSuccess = useCallback((message, options = {}) => {
        return showToast({ type: 'success', message, ...options });
    }, [showToast]);

    const showError = useCallback((message, options = {}) => {
        return showToast({ type: 'error', message, ...options });
    }, [showToast]);

    const showWarning = useCallback((message, options = {}) => {
        return showToast({ type: 'warning', message, ...options });
    }, [showToast]);

    const showInfo = useCallback((message, options = {}) => {
        return showToast({ type: 'info', message, ...options });
    }, [showToast]);

    return {
        toasts,
        showToast,
        hideToast,
        hideAllToasts,
        showSuccess,
        showError,
        showWarning,
        showInfo,
        // Legacy aliases for backward compatibility
        addToast: showToast,
        removeToast: hideToast,
        removeAllToasts: hideAllToasts
    };
};

export default useToast;
