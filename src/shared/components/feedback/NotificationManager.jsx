import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    hideNotification,
    selectNotifications
} from '../../../core/store/slices/uiSlice.js';

/**
 * Notification Manager Component
 * Displays global notifications with auto-dismiss functionality
 */
const NotificationManager = () => {
    const dispatch = useDispatch();
    const notifications = useSelector(selectNotifications);

    const handleDismiss = (id) => {
        dispatch(hideNotification(id));
    };

    // Auto-dismiss notifications after 5 seconds
    React.useEffect(() => {
        notifications.forEach(notification => {
            if (notification.autoDismiss !== false) {
                const timer = setTimeout(() => {
                    handleDismiss(notification.id);
                }, notification.duration || 5000);

                return () => clearTimeout(timer);
            }
        });
    }, [notifications]);

    if (notifications.length === 0) return null;

    return (
        <div className="fixed top-4 right-4 z-50 space-y-2">
            {notifications.map(notification => (
                <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onDismiss={() => handleDismiss(notification.id)}
                />
            ))}
        </div>
    );
};

/**
 * Individual Notification Item Component
 */
const NotificationItem = ({ notification, onDismiss }) => {
    const typeStyles = {
        success: 'bg-green-50 border-green-200 text-green-800',
        error: 'bg-red-50 border-red-200 text-red-800',
        warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
        info: 'bg-blue-50 border-blue-200 text-blue-800',
    };

    const iconMap = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ',
    };

    return (
        <div
            className={`
        max-w-sm w-full border rounded-lg shadow-lg p-4 
        ${typeStyles[notification.type] || typeStyles.info}
        transform transition-all duration-300 ease-in-out
        animate-slide-in-right
      `}
        >
            <div className="flex items-start">
                <div className="flex-shrink-0">
                    <span className="text-lg font-bold">
                        {iconMap[notification.type] || iconMap.info}
                    </span>
                </div>
                <div className="ml-3 w-0 flex-1">
                    {notification.title && (
                        <p className="text-sm font-medium">
                            {notification.title}
                        </p>
                    )}
                    <p className="text-sm">
                        {notification.message}
                    </p>
                </div>
                <div className="ml-4 flex-shrink-0">
                    <button
                        onClick={onDismiss}
                        className="inline-flex text-gray-400 hover:text-gray-600 focus:outline-none"
                    >
                        <span className="sr-only">Close</span>
                        <span className="text-lg">×</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export { NotificationManager };
export default NotificationManager;
