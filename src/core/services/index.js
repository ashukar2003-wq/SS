// Core Services Exports
// Entry point for all domain services

export { BaseService } from './BaseService.js';
export { AuthService } from './AuthService.js';
export { DashboardService } from './DashboardService.js';

// Service factory for dependency injection
export class ServiceFactory {
    constructor() {
        this.services = new Map();
        this.repositories = new Map();
    }

    /**
     * Register a repository
     * @param {string} name - Repository name
     * @param {Object} repository - Repository instance
     */
    registerRepository(name, repository) {
        this.repositories.set(name, repository);
    }

    /**
     * Register a service
     * @param {string} name - Service name
     * @param {Function} ServiceClass - Service class constructor
     * @param {Array} dependencies - Array of dependency names
     */
    registerService(name, ServiceClass, dependencies = []) {
        const deps = dependencies.map(dep => this.repositories.get(dep));
        const service = new ServiceClass(...deps);
        this.services.set(name, service);
        return service;
    }

    /**
     * Get a service instance
     * @param {string} name - Service name
     * @returns {Object} Service instance
     */
    getService(name) {
        const service = this.services.get(name);
        if (!service) {
            throw new Error(`Service '${name}' not found. Make sure it's registered.`);
        }
        return service;
    }

    /**
     * Get a repository instance
     * @param {string} name - Repository name
     * @returns {Object} Repository instance
     */
    getRepository(name) {
        const repository = this.repositories.get(name);
        if (!repository) {
            throw new Error(`Repository '${name}' not found. Make sure it's registered.`);
        }
        return repository;
    }

    /**
     * Clear all services and repositories
     */
    clear() {
        this.services.clear();
        this.repositories.clear();
    }
}

// Singleton service factory instance
export const serviceFactory = new ServiceFactory();
