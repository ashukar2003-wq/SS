// import { useSelector } from 'react-redux';
// import { Navigate, useLocation } from 'react-router-dom';
// import { selectCanAccess, selectIsAuthenticated } from '../../core/store/slices/authSlice.js';

// /**
//  * ProtectedRoute component
//  * Protects routes that require authentication and/or specific permissions
//  */
// export const ProtectedRoute = ({
//     children,
//     requiredPermissions = [],
//     requiredRoles = [],
//     fallbackPath = '/login'
// }) => {
//     const location = useLocation();
//     const isAuthenticated = useSelector(selectIsAuthenticated);
//     const canAccess = useSelector(selectCanAccess(requiredPermissions, requiredRoles));

//     // Not authenticated - redirect to login
//     if (!isAuthenticated) {
//         return (
//             <Navigate
//                 to={fallbackPath}
//                 state={{ from: location }}
//                 replace
//             />
//         );
//     }

//     // Authenticated but no access - redirect to forbidden
//     if (!canAccess) {
//         return (
//             <Navigate
//                 to="/403"
//                 state={{ from: location }}
//                 replace
//             />
//         );
//     }

//     // Authenticated and has access - render children
//     return children;
// };

// /**
//  * RoleBasedRoute component
//  * Simplified role-based protection
//  */
// export const RoleBasedRoute = ({ children, allowedRoles = [], fallbackPath = '/403' }) => {
//     return (
//         <ProtectedRoute
//             requiredRoles={allowedRoles}
//             fallbackPath={fallbackPath}
//         >
//             {children}
//         </ProtectedRoute>
//     );
// };

// /**
//  * PermissionBasedRoute component
//  * Simplified permission-based protection
//  */
// export const PermissionBasedRoute = ({ children, requiredPermissions = [], fallbackPath = '/403' }) => {
//     return (
//         <ProtectedRoute
//             requiredPermissions={requiredPermissions}
//             fallbackPath={fallbackPath}
//         >
//             {children}
//         </ProtectedRoute>
//     );
// };


import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import {
    selectIsAuthenticated,
    selectCanAccess
} from '../../core/store/slices/authSlice.js';

/**
 * ProtectedRoute
 * - Requires authentication
 * - Optionally enforces roles & permissions
 * - StrictMode safe
 * - Redux selector–safe
 */
export const ProtectedRoute = ({
    children,
    requiredPermissions = [],
    requiredRoles = [],
    fallbackPath = '/login'
}) => {
    const location = useLocation();

    // 🔐 Auth state
    const isAuthenticated = useSelector(selectIsAuthenticated);

    // ✅ MEMOIZED selector factory (CRITICAL FIX)
    const canAccessSelector = useMemo(
        () => selectCanAccess(requiredPermissions, requiredRoles),
        [requiredPermissions, requiredRoles]
    );

    const canAccess = useSelector(canAccessSelector);

    // ❌ Not authenticated → login
    if (!isAuthenticated) {
        return (
            <Navigate
                to={fallbackPath}
                state={{ from: location }}
                replace
            />
        );
    }

    // ❌ Authenticated but forbidden → 403
    if (!canAccess) {
        return (
            <Navigate
                to="/403"
                state={{ from: location }}
                replace
            />
        );
    }

    // ✅ Allowed
    return children;
};

/**
 * RoleBasedRoute
 * Usage:
 * <RoleBasedRoute allowedRoles={['ADMIN']} />
 */
export const RoleBasedRoute = ({
    children,
    allowedRoles = [],
    fallbackPath = '/403'
}) => {
    return (
        <ProtectedRoute
            requiredRoles={allowedRoles}
            fallbackPath={fallbackPath}
        >
            {children}
        </ProtectedRoute>
    );
};

/**
 * PermissionBasedRoute
 * Usage:
 * <PermissionBasedRoute requiredPermissions={['USER_READ']} />
 */
export const PermissionBasedRoute = ({
    children,
    requiredPermissions = [],
    fallbackPath = '/403'
}) => {
    return (
        <ProtectedRoute
            requiredPermissions={requiredPermissions}
            fallbackPath={fallbackPath}
        >
            {children}
        </ProtectedRoute>
    );
};
