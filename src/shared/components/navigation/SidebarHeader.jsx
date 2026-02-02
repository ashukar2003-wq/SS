import { Link } from 'react-router-dom';

/**
 * Shared SidebarHeader component with modern design
 * Features branding, logo, and responsive behavior
 * Part of the MVVM architecture - reusable UI component layer
 */
export const SidebarHeader = ({ isCollapsed, isMobile }) => {
    return (
        <div className={`flex items-center h-16 flex-shrink-0 ${(isCollapsed && !isMobile) ? 'px-3' : 'px-6'
            } bg-gray-900 border-b border-gray-800`}>
            <Link
                to="/dashboard"
                className="flex items-center group transition-all duration-200"
            >
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 rounded-xl shadow-lg transform rotate-3 group-hover:rotate-0 transition-transform duration-300">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                    </svg>
                </div>

                {(!isCollapsed || isMobile) && (
                    <div className="ml-3">
                        <span className="text-white font-bold text-lg bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                            StatusGear
                        </span>
                        <p className="text-gray-300 text-xs font-medium">
                            Enterprise Resource Planning
                        </p>
                    </div>
                )}
            </Link>
        </div>
    );
};

export default SidebarHeader;
