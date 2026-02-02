/**
 * Base Service Class
 * Provides common functionality for all domain services
 * Part of the Domain Layer in Clean Architecture
 */
export class BaseService {
    constructor(repository) {
        if (!repository) {
            throw new Error('Repository is required for service initialization');
        }
        this.repository = repository;
        console.log(`[BaseService] Initialized with repository:`, repository.constructor.name || repository);
    }

    /**
     * Handle service operation with error wrapping
     * @param {Function} operation - The operation to execute
     * @param {string} operationName - Name of the operation for error context
     * @returns {Promise<Object>} Service result with success/error structure
     */
    async handleOperation(operation, operationName = 'operation') {
        console.log(`[BaseService] Starting operation: ${operationName}`);
        try {
            const result = await operation();
            console.log(`[BaseService] Operation succeeded: ${operationName}`, result);
            return {
                success: true,
                data: result,
                error: null
            };
        } catch (error) {
            console.error(`[BaseService] ${operationName} failed:`, error);
            return {
                success: false,
                data: null,
                error: error.message || `${operationName} failed`
            };
        }
    }

    /**
     * Validate input data
     * @param {any} data - Data to validate
     * @param {Function} validator - Validation function
     * @returns {Object} Validation result
     */
    validate(data, validator) {
        console.log(`[BaseService] Validating data:`, data);
        
        if (!validator) {
            console.log('[BaseService] No validator provided, assuming valid.');
            return { isValid: true, errors: [] };
        }

        try {
            const result = validator(data);
            console.log(`[BaseService] Validation result:`, result);
            return result;
        } catch (error) {
            console.error('[BaseService] Validation failed:', error);
            return {
                isValid: false,
                errors: [error.message || 'Validation failed']
            };
        }
    }
}
