// Auth Feature Module
// Main exports for the authentication feature

// ViewModels (Business Logic)
export { useAuth } from './viewmodels/useAuth.js';

// Components (UI Components)
export * from './components/index.js';

// Feature configuration
export const authFeature = {
    name: 'auth',
    description: 'Authentication and authorization feature'
};
