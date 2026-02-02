import { Suspense, lazy } from 'react';
import { useSelector } from 'react-redux';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

// Route components
import { ProtectedRoute } from './ProtectedRoute.jsx';
import { PublicRoute } from './PublicRoute.jsx';

// Layouts
import { AuthLayout } from '../layouts/AuthLayout.jsx';
import  DashboardLayout  from '../layouts/DashboardLayout.jsx';
import { PublicLayout } from '../layouts/PublicLayout.jsx';

// Loading component
import { LoadingSpinner } from '../components/feedback/LoadingSpinner.jsx';

// Route configuration
import { selectIsAuthenticated } from '../../core/store/slices/authSlice.js';
import ErrorBoundary from '../utils/ErrorBoundary.jsx';
import { errorRoutes, protectedRoutes, publicRoutes, redirects } from './routes.js';

// Lazy load view components from your existing structure
const Login = lazy(() => import('../../views/auth/LoginPage.jsx'));
const ForgotPassword = lazy(() => import('../../views/auth/ForgotPassword.jsx'));

const StatusGearDashboard = lazy(() => import('../../features/dashboard/views/StatusGearDashboard.jsx'));

const NotFoundScreen = lazy(() => import('../../views/errors/NotFoundScreen.jsx'));
const ForbiddenScreen = lazy(() => import('../../views/errors/ForbiddenScreen.jsx'));
const ServerErrorScreen = lazy(() => import('../../views/errors/ServerErrorScreen.jsx'));




//---------------accountS-----------------







// ERP Module Components


// Component mapping using your existing view structure
const componentMap = {
  Login,
 
  NotFoundScreen,
  ForbiddenScreen,
  ServerErrorScreen,
 StatusGearDashboard,
 ForgotPassword,
 
  
 






};

// Layout mapping
const layoutMap = {
  AuthLayout,
  DashboardLayout,
  PublicLayout,
};

/**
 * Get component by name
 */
const getComponent = (componentName) => {

  return componentMap[componentName] || NotFoundScreen;
};

/**
 * Get layout by name
 */
// const getLayout = (layoutName) => {
//     return layoutMap[layoutName] || PublicLayout;
// };

/**
 * Render route with protection
 */
const renderRoute = (route, isProtected = false) => {
  const Component = getComponent(route.element);

  const routeElement = (
    <Suspense fallback={<LoadingSpinner />}>
      <Component />
    </Suspense>
  );

  if (isProtected) {
    return (
      <ProtectedRoute
        requiredPermissions={route.permissions}
        requiredRoles={route.roles}
      >
        {routeElement}
      </ProtectedRoute>
    );
  }

  return (
    <PublicRoute>
      {routeElement}
    </PublicRoute>
  );
};

/**
 * Main App Router
 */
export const AppRouter = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          {/* Default redirect */}
          <Route
            path="/"
            element={
              <Navigate
                to={isAuthenticated ? redirects.afterLogin : redirects.default}
                replace
              />
            }
          />

          {/* Auth routes with AuthLayout */}
          <Route path="/" element={<AuthLayout />}>
            {publicRoutes.filter(route => route.layout === 'AuthLayout').map((route) => (
              <Route
                key={route.path}
                path={route.path.startsWith('/') ? route.path.slice(1) : route.path}
                element={renderRoute(route, false)}
              />
            ))}
          </Route>

          {/* Protected routes with DashboardLayout */}
          <Route path="/" element={<DashboardLayout />}>
            {protectedRoutes.filter(route => route.layout === 'DashboardLayout').map((route) => (
              <Route
                key={route.path}
                path={route.path.startsWith('/') ? route.path.slice(1) : route.path}
                element={renderRoute(route, true)}
              />
            ))}
          </Route>
          {/* <Route path="/defineactivity" element={<DefineActivity />}>
                        {protectedRoutes.filter(route => route.layout === 'defineactivity').map((route) => (
                            <Route
                                key={route.path}
                                path={route.path.startsWith('/') ? route.path.slice(1) : route.path}
                                element={renderRoute(route, true)}
                            />
                        ))}
                    </Route>
                    <Route path="/activitycategory" element={<Activitycategory />}>
                        {protectedRoutes.filter(route => route.layout === 'activitycategory').map((route) => (
                            <Route
                                key={route.path}
                                path={route.path.startsWith('/') ? route.path.slice(1) : route.path}
                                element={renderRoute(route, true)}
                            />
                        ))}
                    </Route> */}


          {/* <Route path="/" element={<DashboardLayout />}>
            {protectedRoutes.filter(route => route.layout === 'DashboardLayout').map((route) => (
              <Route
                key={route.path}
                path={route.path.startsWith('/') ? route.path.slice(1) : route.path}
                element={renderRoute(route, true)}
              />
            ))}
          </Route> */}



          {/* Public routes with PublicLayout */}
          <Route path="/" element={<PublicLayout />}>
            {publicRoutes.filter(route => route.layout === 'PublicLayout' || !route.layout).map((route) => (
              <Route
                key={route.path}
                path={route.path.startsWith('/') ? route.path.slice(1) : route.path}
                element={renderRoute(route, false)}
              />
            ))}
          </Route>

          {/* Error routes without specific layout */}
          <Route path="/" element={<PublicLayout />}>
            {errorRoutes.map((route) => (
              <Route
                key={route.path}
                path={route.path.startsWith('/') ? route.path.slice(1) : route.path}
                element={renderRoute(route, false)}
              />
            ))}
          </Route>

          {/* Catch all - redirect to 404 */}
          <Route
            path="*"
            element={<Navigate to="/404" replace />}
          />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default AppRouter;