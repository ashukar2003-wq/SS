import { useEffect, useRef, useState } from 'react';

/**
 * Toast component for displaying beautiful notification messages
 * 
 * @param {object} props - Component props
 * @param {string} props.type - Toast type (success, error, warning, info)
 * @param {string} props.title - Toast title
 * @param {string|React.ReactNode} props.message - Toast message content
 * @param {string} props.className - Additional CSS classes
 * @param {function} props.onClose - Close handler function
 * @param {boolean} props.autoClose - Whether toast should auto close
 * @param {number} props.duration - Auto close duration in milliseconds (default: 5000)
 * @param {string} props.position - Toast position (top-right, top-left, bottom-right, bottom-left, top-center, bottom-center)
 * @param {boolean} props.showIcon - Whether to show toast icon
 * @param {boolean} props.showProgress - Whether to show progress bar
 */
function Toast({
    type = 'info',
    title,
    message,
    className = '',
    onClose = null,
    autoClose = true,
    duration = 5000,
    position = 'top-right',
    showIcon = true,
    showProgress = true
}) {
    const [isVisible, setIsVisible] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const toastRef = useRef(null);
    const [progress, setProgress] = useState(100);

    useEffect(() => {
        if (autoClose && duration > 0 && !isPaused) {
            // Progress bar animation
            const progressInterval = setInterval(() => {
                setProgress(prev => {
                    const newProgress = prev - (100 / (duration / 100));
                    return newProgress <= 0 ? 0 : newProgress;
                });
            }, 100);

            // Auto close timer
            const timer = setTimeout(() => {
                handleClose();
            }, duration);

            return () => {
                clearInterval(progressInterval);
                clearTimeout(timer);
            };
        }
    }, [autoClose, duration, isPaused]);

    // Add keyboard accessibility
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                handleClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(() => {
            if (onClose) onClose();
        }, 300); // Wait for exit animation
    };

    const handleMouseEnter = () => {
        if (autoClose) setIsPaused(true);
    };

    const handleMouseLeave = () => {
        if (autoClose) setIsPaused(false);
    };

    if (!message && !title) return null;

    // Define premium styles and icons based on toast type
    const toastStyles = {
        success: {
            containerClass: 'bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 border border-emerald-200/60 shadow-2xl backdrop-blur-xl ring-1 ring-emerald-100/50',
            iconClass: 'text-emerald-600',
            progressClass: 'bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500 shadow-lg',
            glowClass: 'shadow-emerald-200/50',
            accentClass: 'bg-gradient-to-br from-emerald-400 to-green-500',
            icon: (
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        },
        error: {
            containerClass: 'bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 border border-red-200/60 shadow-2xl backdrop-blur-xl ring-1 ring-red-100/50',
            iconClass: 'text-red-600',
            progressClass: 'bg-gradient-to-r from-red-400 via-rose-500 to-pink-500 shadow-lg',
            glowClass: 'shadow-red-200/50',
            accentClass: 'bg-gradient-to-br from-red-400 to-rose-500',
            icon: (
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        },
        warning: {
            containerClass: 'bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 border border-amber-200/60 shadow-2xl backdrop-blur-xl ring-1 ring-amber-100/50',
            iconClass: 'text-amber-600',
            progressClass: 'bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 shadow-lg',
            glowClass: 'shadow-amber-200/50',
            accentClass: 'bg-gradient-to-br from-amber-400 to-orange-500',
            icon: (
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 8V12M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        },
        info: {
            containerClass: 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border border-blue-200/60 shadow-2xl backdrop-blur-xl ring-1 ring-blue-100/50',
            iconClass: 'text-blue-600',
            progressClass: 'bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 shadow-lg',
            glowClass: 'shadow-blue-200/50',
            accentClass: 'bg-gradient-to-br from-blue-400 to-indigo-500',
            icon: (
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13 16H12V12H11M12 8H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        }
    };

    // Position styles
    const positionStyles = {
        'top-right': 'top-4 right-4 sm:top-5 sm:right-5',
        'top-left': 'top-4 left-4 sm:top-5 sm:left-5',
        'bottom-right': 'bottom-4 right-4 sm:bottom-5 sm:right-5',
        'bottom-left': 'bottom-4 left-4 sm:bottom-5 sm:left-5',
        'top-center': 'top-4 left-1/2 transform -translate-x-1/2 sm:top-5',
        'bottom-center': 'bottom-4 left-1/2 transform -translate-x-1/2 sm:bottom-5'
    };

    const currentStyle = toastStyles[type] || toastStyles.info;

    const toastClasses = [
        'w-full max-w-md rounded-2xl overflow-hidden transition-all duration-700 ease-out transform border-0 relative',
        currentStyle.containerClass,
        isVisible ? 'translate-y-0 opacity-100 scale-100 rotate-0' : 'translate-y-6 opacity-0 scale-95 rotate-2',
        className
    ].filter(Boolean).join(' ');

    return (
        <div
            ref={toastRef}
            className={`${toastClasses} group hover:scale-105 hover:-translate-y-1 transition-all duration-500 ease-out ${currentStyle.glowClass}`}
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            tabIndex={0}
            style={{
                boxShadow: `
                    0 20px 25px -5px rgba(0, 0, 0, 0.1),
                    0 10px 10px -5px rgba(0, 0, 0, 0.04),
                    0 0 0 1px rgba(255, 255, 255, 0.5),
                    inset 0 1px 0 0 rgba(255, 255, 255, 0.1)
                `
            }}
        >
            {/* Premium glow effect */}
            <div className={`absolute inset-0 rounded-2xl ${currentStyle.accentClass} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />

            {/* Subtle noise texture overlay */}
            <div
                className="absolute inset-0 rounded-2xl opacity-[0.02] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                }}
            />

            {/* Progress bar */}
            {showProgress && autoClose && (
                <div className="absolute bottom-0 left-0 right-0 h-2 bg-black/5 overflow-hidden rounded-b-2xl">
                    <div
                        className={`h-full transition-all duration-100 ease-linear ${currentStyle.progressClass} relative ${isPaused ? 'animate-pulse' : ''}`}
                        style={{ width: `${progress}%` }}
                        role="progressbar"
                        aria-valuenow={progress}
                        aria-valuemin="0"
                        aria-valuemax="100"
                    >
                        {/* Progress bar shimmer effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-shimmer" />
                    </div>
                </div>
            )}

            <div className="p-5 sm:p-6 flex items-start gap-4 relative z-10">
                {showIcon && (
                    <div className="flex-shrink-0 relative group">
                        {/* Icon background with premium gradient */}
                        <div className={`rounded-2xl ${currentStyle.accentClass} p-3 shadow-lg ring-1 ring-white/20 backdrop-blur-sm transform group-hover:scale-110 transition-transform duration-300`}>
                            <div className="text-white drop-shadow-sm">
                                {currentStyle.icon}
                            </div>
                        </div>

                        {/* Subtle pulse animation for the icon */}
                        <div className={`absolute inset-0 rounded-2xl ${currentStyle.accentClass} opacity-20 animate-ping`}
                            style={{ animationDuration: '2s', animationIterationCount: '2' }} />
                    </div>
                )}

                <div className="flex-1 min-w-0 space-y-1">
                    {title && (
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight leading-tight">
                            {title}
                        </h3>
                    )}

                    <div className="text-sm sm:text-base text-gray-700 leading-relaxed break-words font-medium">
                        {message}
                    </div>
                </div>

                <div className="ml-4 flex-shrink-0">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="inline-flex text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 rounded-xl p-2 transition-all duration-300 hover:bg-white/50 hover:scale-110 backdrop-blur-sm border border-transparent hover:border-gray-200/50"
                        aria-label="Close notification"
                    >
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Toast;
