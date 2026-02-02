import { Link } from 'react-router-dom';

/**
 * 403 Forbidden Screen
 */
function ForbiddenScreen() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="relative bg-white/90 backdrop-blur-xl shadow-2xl border border-red-100 rounded-3xl p-12 max-w-lg w-full flex flex-col items-center min-h-[400px] max-h-[90vh] justify-center transition-transform duration-300 hover:scale-[1.025] focus-within:scale-[1.025] animate-fade-in-premium">
                {/* Animated SVG Illustration */}
                <div className="mb-8 flex flex-col items-center">
                    <svg className="w-36 h-36 mb-4 animate-float-premium drop-shadow-xl" viewBox="0 0 144 144" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <ellipse cx="72" cy="124" rx="54" ry="13" fill="#FEE2E2" />
                        <rect x="36" y="52" width="72" height="56" rx="16" fill="url(#forbiddenGradient)" />
                        <rect x="56" y="36" width="32" height="32" rx="16" fill="#fff" stroke="#F87171" strokeWidth="4" />
                        <rect x="68" y="80" width="8" height="16" rx="4" fill="#fff" />
                        <circle cx="72" cy="92" r="4" fill="#F87171" />
                        {/* Sparkle */}
                        <g className="animate-sparkle">
                            <circle cx="112" cy="36" r="2.5" fill="#FBBF24" />
                            <circle cx="36" cy="104" r="2" fill="#F472B6" />
                            <circle cx="124" cy="92" r="2" fill="#34D399" />
                        </g>
                        <defs>
                            <linearGradient id="forbiddenGradient" x1="36" y1="52" x2="108" y2="108" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#F87171" />
                                <stop offset="1" stopColor="#FECACA" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <h1 className="text-7xl font-extrabold bg-gradient-to-r from-red-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent mb-2 tracking-tight drop-shadow-lg select-none">403</h1>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-3">Access Forbidden</h2>
                    <p className="text-gray-600 mb-7 text-base max-w-xs text-center">
                        You don't have permission to access this resource.<br />
                        If you believe this is a mistake, please contact support.
                    </p>
                </div>
                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold text-lg px-8 py-3 rounded-xl shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 hover:-translate-y-1"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l7-7m0 0l7 7m-7-7v18" /></svg>
                    Go to Dashboard
                </Link>
             
                {/* Decorative gradient blur */}
                <div className="absolute -z-10 -top-12 -right-12 w-44 h-44 bg-gradient-to-br from-red-200 via-pink-200 to-yellow-100 rounded-full blur-3xl opacity-60 animate-pulse-premium" />
                <div className="absolute -z-10 -bottom-12 -left-12 w-36 h-36 bg-gradient-to-tr from-pink-200 via-yellow-100 to-red-100 rounded-full blur-2xl opacity-50 animate-pulse-premium" />
                <style>{`
                    @keyframes float-premium {
                        0% { transform: translateY(0); }
                        50% { transform: translateY(-10px); }
                        100% { transform: translateY(0); }
                    }
                    .animate-float-premium { animation: float-premium 3.5s ease-in-out infinite; }
                    @keyframes fade-in-premium {
                        from { opacity: 0; transform: scale(0.97) translateY(20px); }
                        to { opacity: 1; transform: scale(1) translateY(0); }
                    }
                    .animate-fade-in-premium { animation: fade-in-premium 0.8s cubic-bezier(0.4,0,0.2,1) both; }
                    @keyframes pulse-premium {
                        0%, 100% { opacity: 0.5; }
                        50% { opacity: 1; }
                    }
                    .animate-pulse-premium { animation: pulse-premium 4s ease-in-out infinite; }
                    @keyframes sparkle {
                        0%, 100% { opacity: 0.7; transform: scale(1); }
                        50% { opacity: 1; transform: scale(1.3); }
                    }
                    .animate-sparkle { animation: sparkle 2.5s ease-in-out infinite; }
                `}</style>
            </div>
        </div>
    );
}

export default ForbiddenScreen;
