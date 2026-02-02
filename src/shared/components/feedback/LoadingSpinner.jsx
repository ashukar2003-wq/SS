/**
 * Loading Spinner Component
 * Reusable loading indicator
 */
export const LoadingSpinner = ({
    size = 'medium',
    color = 'primary',
    message = 'Loading...',
    className = ''
}) => {
    const sizeClasses = {
        small: 'h-4 w-4',
        medium: 'h-8 w-8',
        large: 'h-12 w-12',
        xlarge: 'h-16 w-16',
    };

    const colorClasses = {
        primary: 'border-blue-600',
        secondary: 'border-gray-600',
        success: 'border-green-600',
        warning: 'border-yellow-600',
        danger: 'border-red-600',
    };

    return (
        <div className={`flex flex-col items-center justify-center ${className}`}>
            <div
                className={`
          ${sizeClasses[size]} 
          ${colorClasses[color]}
          border-4 border-t-transparent border-r-transparent
          rounded-full animate-spin
        `}
            />
            {message && (
                <p className="mt-2 text-sm text-gray-600 text-center">
                    {message}
                </p>
            )}
        </div>
    );
};

/**
 * Full Screen Loading
 */
export const FullScreenLoading = ({ message = 'Loading...' }) => {
    return (
        <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
            <LoadingSpinner size="large" message={message} />
        </div>
    );
};

/**
 * Skeleton Loading
 */
export const SkeletonLoader = ({
    lines = 3,
    className = '',
    animated = true
}) => {
    return (
        <div className={`space-y-3 ${className}`}>
            {Array.from({ length: lines }).map((_, index) => (
                <div
                    key={index}
                    className={`
            h-4 bg-gray-200 rounded
            ${animated ? 'animate-pulse' : ''}
            ${index === lines - 1 ? 'w-3/4' : 'w-full'}
          `}
                />
            ))}
        </div>
    );
};

/**
 * Card Skeleton
 */
export const CardSkeleton = ({ className = '' }) => {
    return (
        <div className={`bg-white rounded-lg shadow p-6 ${className}`}>
            <div className="animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                <div className="space-y-3">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-4 bg-gray-200 rounded w-4/6"></div>
                </div>
            </div>
        </div>
    );
};

// Default export for backward compatibility
export default LoadingSpinner;
