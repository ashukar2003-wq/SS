/**
 * Loading Spinner Component
 * Reusable loading indicator with different sizes and styles
 * 
 * @param {object} props - Component props
 * @param {string} props.size - Spinner size (sm, md, lg, xl)
 * @param {string} props.color - Spinner color (blue, gray, white)
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.text - Loading text to display
 */
export const LoadingSpinner = ({
    size = 'md',
    color = 'blue',
    className = '',
    text = ''
}) => {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-8 h-8',
        xl: 'w-12 h-12'
    };

    const colorClasses = {
        blue: 'text-blue-600',
        gray: 'text-gray-600',
        white: 'text-white'
    };

    const spinnerClasses = [
        'animate-spin',
        sizeClasses[size],
        colorClasses[color],
        className
    ].filter(Boolean).join(' ');

    return (
        <div className="flex items-center justify-center">
            <div className={spinnerClasses}>
                <svg fill="none" viewBox="0 0 24 24">
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    />
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                </svg>
            </div>
            {text && (
                <span className="ml-2 text-sm text-gray-600">
                    {text}
                </span>
            )}
        </div>
    );
};

export default LoadingSpinner;
