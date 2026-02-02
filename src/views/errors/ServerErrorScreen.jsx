import { Link } from 'react-router-dom';

/**
 * 500 Server Error Screen
 */
function ServerErrorScreen() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="relative bg-white/90 backdrop-blur-xl shadow-2xl border border-yellow-100 rounded-3xl p-12 max-w-lg w-full flex flex-col items-center min-h-[400px] max-h-[90vh] justify-center transition-transform duration-300 hover:scale-[1.025] focus-within:scale-[1.025] animate-fade-in-premium">
                {/* Animated SVG Illustration */}
                <div className="mb-8 flex flex-col items-center">
                    <svg className="w-36 h-36 mb-4 animate-float-premium drop-shadow-xl" viewBox="0 0 144 144" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <ellipse cx="72" cy="124" rx="54" ry="13" fill="#FEF9C3" />
                        {/* Broken server/cloud illustration */}
                        <rect x="36" y="60" width="72" height="36" rx="12" fill="url(#serverGradient)" />
                        <rect x="48" y="48" width="48" height="24" rx="8" fill="#fff" stroke="#FBBF24" strokeWidth="3" />
                        <rect x="60" y="72" width="24" height="8" rx="4" fill="#fff" />
                        <path d="M60 84 l8 8 l8 -8" stroke="#F87171" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        {/* Sparkle */}
                        <g className="animate-sparkle">
                            <circle cx="112" cy="36" r="2.5" fill="#FBBF24" />
                            <circle cx="36" cy="104" r="2" fill="#F472B6" />
                            <circle cx="124" cy="92" r="2" fill="#34D399" />
                        </g>
                        <defs>
                            <linearGradient id="serverGradient" x1="36" y1="60" x2="108" y2="96" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#FBBF24" />
                                <stop offset="1" stopColor="#FEF3C7" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <h1 className="text-7xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 bg-clip-text text-transparent mb-2 tracking-tight drop-shadow-lg select-none">500</h1>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-3">Server Error</h2>
                    <p className="text-gray-600 mb-7 text-base max-w-xs text-center">
                        Something went wrong on our end. Please try again later.<br />
                        If the problem persists, contact support.
                    </p>
                </div>
                <button
                    onClick={() => window.location.reload()}
                    className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-white font-semibold text-lg px-8 py-3 rounded-xl shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:ring-offset-2 hover:-translate-y-1"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                    Try Again
                </button>
                <Link
                    to="/dashboard"
                    className="mt-4 inline-flex items-center gap-2 border border-gray-300 text-gray-700 py-3 px-6 rounded-xl bg-white hover:bg-gray-50 transition-all duration-200 font-medium text-base focus:outline-none focus:ring-2 focus:ring-yellow-200 hover:-translate-y-0.5"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l7-7m0 0l7 7m-7-7v18" /></svg>
                    Go to Dashboard
                </Link>
                {/* Decorative gradient blur */}
                <div className="absolute -z-10 -top-12 -right-12 w-44 h-44 bg-gradient-to-br from-yellow-200 via-orange-200 to-pink-100 rounded-full blur-3xl opacity-60 animate-pulse-premium" />
                <div className="absolute -z-10 -bottom-12 -left-12 w-36 h-36 bg-gradient-to-tr from-orange-200 via-pink-100 to-yellow-100 rounded-full blur-2xl opacity-50 animate-pulse-premium" />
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

export default ServerErrorScreen;
