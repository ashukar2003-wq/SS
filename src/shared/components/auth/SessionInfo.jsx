/**
 * SessionInfo Component
 * Displays information from the persisted login response
 */

import { usePersistedAuth, useSessionExpiryWarning } from '../../hooks/usePersistedAuth.js';

/**
 * Component that displays session information from persisted login data
 */
const SessionInfo = ({ className = '', showDebugInfo = false }) => {
    const {
        sessionInfo,
        loginResponse,
        formattedTimeUntilExpiry,
        sessionValid,
        expiringSoon
    } = usePersistedAuth();

    const {
        showWarning,
        dismissWarning
    } = useSessionExpiryWarning();

    if (!sessionInfo.isLoggedIn) {
        return null;
    }

    return (
        <div className={`bg-white border border-gray-200 rounded-lg shadow-sm p-4 ${className}`}>
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">Session Info</h3>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${sessionValid
                    ? expiringSoon
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                    }`}>
                    {sessionValid ? (expiringSoon ? 'Expiring Soon' : 'Active') : 'Expired'}
                </div>
            </div>

            <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                    <span className="text-gray-600">User:</span>
                    <span className="font-medium">{sessionInfo.userName}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium">{sessionInfo.userEmail}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-gray-600">Role:</span>
                    <span className="font-medium capitalize">{sessionInfo.userRole}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-gray-600">Login Time:</span>
                    <span className="font-medium">{sessionInfo.loginTime}</span>
                </div>

                {formattedTimeUntilExpiry && (
                    <div className="flex justify-between">
                        <span className="text-gray-600">Expires In:</span>
                        <span className={`font-medium ${expiringSoon ? 'text-yellow-600' : 'text-gray-900'}`}>
                            {formattedTimeUntilExpiry}
                        </span>
                    </div>
                )}

                <div className="flex justify-between">
                    <span className="text-gray-600">Session ID:</span>
                    <span className="font-mono text-xs">{sessionInfo.sessionId}</span>
                </div>
            </div>

            {/* Session Expiry Warning */}
            {showWarning && (
                <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <div className="text-yellow-400 mr-2">⚠️</div>
                            <div>
                                <p className="text-sm font-medium text-yellow-800">
                                    Session Expiring Soon
                                </p>
                                <p className="text-xs text-yellow-700">
                                    Your session will expire in {formattedTimeUntilExpiry}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={dismissWarning}
                            className="text-yellow-600 hover:text-yellow-800 text-sm font-medium"
                        >
                            Dismiss
                        </button>
                    </div>
                </div>
            )}

            {/* Debug Information (Development only) */}
            {showDebugInfo && process.env.NODE_ENV === 'development' && (
                <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-medium text-gray-600 mb-2">
                        Debug Info (Dev Only)
                    </summary>
                    <pre className="text-xs bg-gray-50 p-2 rounded border overflow-auto">
                        {JSON.stringify(loginResponse, null, 2)}
                    </pre>
                </details>
            )}
        </div>
    );
};

/**
 * Compact session status indicator
 */
export const SessionStatus = ({ className = '' }) => {
    const { sessionInfo, expiringSoon, sessionValid } = usePersistedAuth();

    if (!sessionInfo.isLoggedIn) {
        return null;
    }

    return (
        <div className={`flex items-center space-x-2 ${className}`}>
            <div className={`w-2 h-2 rounded-full ${sessionValid
                ? expiringSoon
                    ? 'bg-yellow-400'
                    : 'bg-green-400'
                : 'bg-red-400'
                }`} />
            <span className="text-sm text-gray-600">
                {sessionInfo.userName} • {sessionInfo.userRole}
            </span>
        </div>
    );
};

/**
 * Session expiry countdown timer
 */
export const SessionCountdown = ({ className = '' }) => {
    const { formattedTimeUntilExpiry, expiringSoon, sessionValid } = usePersistedAuth();

    if (!sessionValid || !formattedTimeUntilExpiry) {
        return null;
    }

    return (
        <div className={`text-sm ${expiringSoon ? 'text-yellow-600' : 'text-gray-600'} ${className}`}>
            Session expires in {formattedTimeUntilExpiry}
        </div>
    );
};

export { SessionInfo };
export default SessionInfo;
