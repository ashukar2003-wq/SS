import { Link } from 'react-router-dom';

/**
 * 404 Not Found Screen
 */
function NotFoundScreen() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="relative bg-white/90 backdrop-blur-xl shadow-2xl border border-indigo-100 rounded-3xl p-12 max-w-lg w-full flex flex-col items-center min-h-[400px] max-h-[90vh] justify-center transition-transform duration-300 hover:scale-[1.025] focus-within:scale-[1.025] animate-fade-in-premium">
                {/* Animated Illustration/Icon */}
                <div className="mb-8 flex flex-col items-center">
                    <svg className="w-36 h-36 mb-4 animate-float-premium drop-shadow-xl" viewBox="0 0 144 144" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <ellipse cx="72" cy="124" rx="54" ry="13" fill="#EEF2FF" />
                        <circle cx="72" cy="68" r="48" fill="url(#gradientMain)" />
                        <ellipse cx="72" cy="68" rx="32" ry="14" fill="#A5B4FC" opacity=".7" />
                        <circle cx="58" cy="62" r="6" fill="#fff" />
                        <circle cx="86" cy="62" r="6" fill="#fff" />
                        <rect x="64" y="86" width="16" height="7" rx="3.5" fill="#fff" />
                        {/* Sparkle */}
                        <g className="animate-sparkle">
                            <circle cx="112" cy="36" r="2.5" fill="#FBBF24" />
                            <circle cx="36" cy="104" r="2" fill="#F472B6" />
                            <circle cx="124" cy="92" r="2" fill="#34D399" />
                        </g>
                        <defs>
                            <linearGradient id="gradientMain" x1="24" y1="20" x2="120" y2="116" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#6366F1" />
                                <stop offset="1" stopColor="#A5B4FC" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <h1 className="text-7xl font-extrabold bg-gradient-to-r from-indigo-400 via-blue-500 to-purple-400 bg-clip-text text-transparent mb-2 tracking-tight drop-shadow-lg select-none">404</h1>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-3">Page Not Found</h2>
                    <p className="text-gray-600 mb-7 text-base max-w-xs text-center">
                        Sorry, the page you're looking for doesn't exist or has been moved.<br />
                        Let's get you back on track!
                    </p>
                </div>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-lg px-8 py-3 rounded-xl shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 hover:-translate-y-1"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l7-7m0 0l7 7m-7-7v18" /></svg>
                    Go to Homepage
                </Link>
                <a
                    href="mailto:support@statusgear.com"
                    className="mt-4 text-indigo-500 hover:text-indigo-700 text-sm font-medium underline underline-offset-2 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-300"
                >
                    Contact Support
                </a>
                {/* Decorative gradient blur */}
                <div className="absolute -z-10 -top-12 -right-12 w-44 h-44 bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 rounded-full blur-3xl opacity-60 animate-pulse-premium" />
                <div className="absolute -z-10 -bottom-12 -left-12 w-36 h-36 bg-gradient-to-tr from-blue-200 via-cyan-200 to-teal-200 rounded-full blur-2xl opacity-50 animate-pulse-premium" />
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

export default NotFoundScreen;
