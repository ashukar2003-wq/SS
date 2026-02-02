// Dashboard Feature Module
// Main exports for the dashboard feature

// ViewModels (Business Logic)
export * from './viewmodels/index.js';

// Views (Business Logic Views)
export * from './views/index.js';

// Components (UI Components)
export * from './components/index.js';

// Feature configuration
export const dashboardFeature = {
    name: 'dashboard',
    description: 'Dashboard and analytics feature',
    routes: [
        { path: '/dashboard', component: 'DashboardView' },
        { path: '/reports', component: 'ReportsView' },
        { path: '/analytics', component: 'AnalyticsView' }
    ]
};
