import { useAuth } from '../../hooks/useAuth.js';

/**
 * Shared UserProfile component with modern design
 * Features user information, avatar, status indicator, and role display
 * Part of the MVVM architecture - reusable UI component layer
 */
export const UserProfile = ({ isCollapsed, isMobile }) => {
    const { user } = useAuth();

    if (isCollapsed && !isMobile) {
        return null;
    }

    return (
        <div className="px-4 py-4 bg-gray-800 border-b border-gray-700">
            <div className="flex items-center">
                <div className="flex-shrink-0 relative">
                    {/* User avatar with gradient */}
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                        <span className="text-white font-semibold text-sm">
                            {user?.username?.charAt(0).toUpperCase() || 'U'}
                        </span>
                    </div>

                    {/* Online status indicator */}
                    <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-400 rounded-full border-2 border-gray-800 shadow-sm"></div>
                </div>

                <div className="ml-3 flex-1 min-w-0">
                    <p className="text-white font-medium text-sm truncate">
                        {user?.username || 'User'}
                    </p>

                    <div className="flex items-center space-x-2 mt-1">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/30">
                            {user?.role?.toUpperCase() || 'ROLE'}
                        </span>

                        <div className="flex items-center text-xs text-gray-400">
                            <div className="h-1 w-1 bg-green-400 rounded-full mr-1"></div>
                            <span>Online</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
