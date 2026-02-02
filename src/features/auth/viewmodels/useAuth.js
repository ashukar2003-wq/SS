// Re-export the main auth hook to maintain API consistency
// This ensures feature components can import from their local path
// while actually using the centralized auth implementation
export { useAuth } from '../../../shared/hooks/useAuth.js';
