import { useDispatch, useSelector } from 'react-redux';
import { removeToast, selectToasts } from '../../../core/store/slices/toastSlice.js';
import Toast from './Toast';

/**
 * Redux-connected container component for managing multiple toast notifications
 * 
 * @param {object} props - Component props
 * @param {string} props.position - Global position for all toasts (top-right, top-left, bottom-right, bottom-left, top-center, bottom-center)
 * @param {number} props.limit - Maximum number of toasts to display at once (default: 5)
 * @param {number} props.spacing - Spacing between toasts in pixels (default: 16)
 */
function ToastContainer({ position = 'top-right', limit = 5, spacing = 16 }) {
    const toasts = useSelector(selectToasts);
    const dispatch = useDispatch();

    const handleRemoveToast = (id) => {
        dispatch(removeToast(id));
    };

    if (!toasts.length) return null;

    // Group toasts by position
    const toastsByPosition = toasts.reduce((acc, toast) => {
        const toastPosition = toast.position || position;
        if (!acc[toastPosition]) {
            acc[toastPosition] = [];
        }
        acc[toastPosition].push(toast);
        return acc;
    }, {});

    // Position styles for containers with enhanced premium positioning
    const containerPositionStyles = {
        'top-right': 'top-6 right-6 sm:top-8 sm:right-8 items-end',
        'top-left': 'top-6 left-6 sm:top-8 sm:left-8 items-start',
        'bottom-right': 'bottom-6 right-6 sm:bottom-8 sm:right-8 items-end',
        'bottom-left': 'bottom-6 left-6 sm:bottom-8 sm:left-8 items-start',
        'top-center': 'top-6 left-1/2 transform -translate-x-1/2 sm:top-8 items-center',
        'bottom-center': 'bottom-6 left-1/2 transform -translate-x-1/2 sm:bottom-8 items-center'
    };

    // Determine animation direction based on position
    const getAnimationDirection = (pos) => {
        if (pos.includes('right')) return 'right';
        if (pos.includes('left')) return 'left';
        return 'center';
    };

    return (
        <>
            {Object.entries(toastsByPosition).map(([pos, positionToasts]) => {
                const direction = getAnimationDirection(pos);
                const limitedToasts = positionToasts.slice(0, limit);

                return (
                    <div
                        key={pos}
                        className={`fixed z-50 flex flex-col pointer-events-none ${containerPositionStyles[pos] || containerPositionStyles['top-right']}`}
                        style={{
                            maxWidth: 'min(calc(100% - 32px), 450px)',
                            gap: `${spacing}px`
                        }}
                        role="region"
                        aria-label="Notifications"
                    >
                        {limitedToasts.map((toast, index) => (
                            <div
                                key={toast.id}
                                className={`pointer-events-auto transform transition-all duration-700 ease-out animate-slideIn-${direction}`}
                                style={{
                                    animationDelay: `${index * 120}ms`,
                                    animationFillMode: 'both',
                                    filter: 'drop-shadow(0 10px 25px rgba(0, 0, 0, 0.15))'
                                }}
                            >
                                <Toast
                                    {...toast}
                                    onClose={() => handleRemoveToast(toast.id)}
                                    position={pos}
                                />
                            </div>
                        ))}

                        {positionToasts.length > limit && (
                            <div className="pointer-events-auto bg-gradient-to-r from-gray-800 via-gray-900 to-white text-white px-6 py-3 rounded-2xl text-sm text-center shadow-2xl backdrop-blur-xl border border-gray-700/50 ring-1 ring-white/10">
                                <span className="font-semibold">+{positionToasts.length - limit}</span>
                                <span className="text-gray-300 ml-1">more notifications</span>
                            </div>
                        )}
                    </div>
                );
            })}

            {/* Premium CSS animations with enhanced easing */}
            <style jsx>{`
                @keyframes slideInRight {
                    0% {
                        transform: translateX(120%) scale(0.8) rotate(5deg);
                        opacity: 0;
                        filter: blur(4px);
                    }
                    60% {
                        transform: translateX(-5%) scale(1.02) rotate(-1deg);
                        opacity: 0.9;
                        filter: blur(1px);
                    }
                    100% {
                        transform: translateX(0) scale(1) rotate(0deg);
                        opacity: 1;
                        filter: blur(0px);
                    }
                }
                
                @keyframes slideInLeft {
                    0% {
                        transform: translateX(-120%) scale(0.8) rotate(-5deg);
                        opacity: 0;
                        filter: blur(4px);
                    }
                    60% {
                        transform: translateX(5%) scale(1.02) rotate(1deg);
                        opacity: 0.9;
                        filter: blur(1px);
                    }
                    100% {
                        transform: translateX(0) scale(1) rotate(0deg);
                        opacity: 1;
                        filter: blur(0px);
                    }
                }
                
                @keyframes slideInCenter {
                    0% {
                        transform: translateY(-40px) scale(0.8) rotate(2deg);
                        opacity: 0;
                        filter: blur(4px);
                    }
                    60% {
                        transform: translateY(-5px) scale(1.02) rotate(-1deg);
                        opacity: 0.9;
                        filter: blur(1px);
                    }
                    100% {
                        transform: translateY(0) scale(1) rotate(0deg);
                        opacity: 1;
                        filter: blur(0px);
                    }
                }

                @keyframes shimmer {
                    0% { transform: translateX(-100%) skewX(-12deg); }
                    100% { transform: translateX(300%) skewX(-12deg); }
                }
                
                .animate-slideIn-right {
                    animation: slideInRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                
                .animate-slideIn-left {
                    animation: slideInLeft 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                
                .animate-slideIn-center {
                    animation: slideInCenter 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }

                .animate-shimmer {
                    animation: shimmer 2s infinite;
                }

                /* Enhanced hover states */
                .group:hover .animate-ping {
                    animation-play-state: paused;
                }

                /* Premium backdrop blur support */
                @supports (backdrop-filter: blur(20px)) {
                    .backdrop-blur-xl {
                        backdrop-filter: blur(20px) saturate(180%);
                    }
                }

                /* Fallback for older browsers */
                @supports not (backdrop-filter: blur(20px)) {
                    .backdrop-blur-xl {
                        background-color: rgba(255, 255, 255, 0.9);
                    }
                }
            `}</style>
        </>
    );
}

export default ToastContainer;
