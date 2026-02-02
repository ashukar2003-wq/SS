import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { selectIsAuthenticated } from '../../core/store/slices/authSlice.js';
import { redirects } from './routes.js';

/**
 * PublicRoute component
 * Protects routes that should only be accessible to unauthenticated users
 * (like login, register, forgot password)
 */
export const PublicRoute = ({
    children,
    redirectTo = redirects.afterLogin,
    redirectIfAuthenticated = true
}) => {
    const location = useLocation();
    const isAuthenticated = useSelector(selectIsAuthenticated);

    // If user is authenticated and we should redirect
    if (isAuthenticated && redirectIfAuthenticated) {
        // Get the intended destination from location state, or use default
        const from = location.state?.from?.pathname || redirectTo;
        return <Navigate to={from} replace />;
    }

    // Not authenticated or redirect is disabled - render children
    return children;
};

/**
 * GuestOnlyRoute component
 * Alternative name for PublicRoute for clarity
 */
export const GuestOnlyRoute = PublicRoute;
