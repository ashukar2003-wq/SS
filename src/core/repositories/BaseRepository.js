import { eventBus, DomainEvents } from '../domain/DomainEvents.js';

/**
 * Repository Error Classes
 */
export class RepositoryError extends Error {
    constructor(message, code = 'REPOSITORY_ERROR', details = {}) {
        super(message);
        this.name = 'RepositoryError';
        this.code = code;
        this.details = details;
        this.timestamp = new Date().toISOString();
    }
}

export class NotFoundError extends RepositoryError {
    constructor(resource, identifier) {
        super(`${resource} with identifier '${identifier}' not found`, 'NOT_FOUND', {
            resource,
            identifier
        });
        this.name = 'NotFoundError';
    }
}

export class ValidationError extends RepositoryError {
    constructor(errors) {
        super('Validation failed', 'VALIDATION_ERROR', { errors });
        this.name = 'ValidationError';
        this.errors = errors;
    }
}

export class ConflictError extends RepositoryError {
    constructor(message, conflictDetails = {}) {
        super(message, 'CONFLICT', conflictDetails);
        this.name = 'ConflictError';
    }
}

/**
 * Enhanced Base Repository Class
 */
export class BaseRepository {
    constructor(apiService, options = {}) {
        if (!apiService) {
            throw new Error('API service is required for repository initialization');
        }

        this.apiService = apiService;
        this.cache = new Map();
        this.cacheTimeout = options.cacheTimeout || 5 * 60 * 1000;
        this.entityName = options.entityName || 'Entity';
        this.enableEvents = options.enableEvents !== false;
        this.retryAttempts = options.retryAttempts || 3;
        this.retryDelay = options.retryDelay || 1000;

        console.log(`[BaseRepository] Initialized for ${this.entityName}`);
    }

    async handleOperation(operation, operationName = 'operation', context = {}) {
        const startTime = Date.now();
        let attempt = 0;

        console.log(`[Repository] Starting operation: ${operationName}`);

        while (attempt < this.retryAttempts) {
            try {
                const result = await operation();
                console.log(`[Repository] Operation succeeded: ${operationName} (attempt ${attempt + 1})`);

                if (this.enableEvents) {
                    await eventBus.publish('repository.operation.success', {
                        repository: this.constructor.name,
                        operation: operationName,
                        duration: Date.now() - startTime,
                        attempt: attempt + 1,
                        context
                    });
                }

                return result;
            } catch (error) {
                attempt++;
                const isLastAttempt = attempt >= this.retryAttempts;
                const isRetryable = this._isRetryableError(error);

                console.warn(`[Repository] Operation failed (attempt ${attempt}) - ${operationName}:`, error);

                if (!isRetryable || isLastAttempt) {
                    const enhancedError = this._enhanceError(error, operationName, context);

                    if (this.enableEvents) {
                        await eventBus.publish(DomainEvents.ERROR_OCCURRED, {
                            repository: this.constructor.name,
                            operation: operationName,
                            error: enhancedError.message,
                            code: enhancedError.code,
                            attempt,
                            duration: Date.now() - startTime,
                            context
                        });
                    }

                    console.error(`[Repository] Giving up after ${attempt} attempts - ${operationName}`);
                    throw enhancedError;
                }

                console.log(`[Repository] Retrying ${operationName} in ${this.retryDelay * attempt}ms...`);
                await this.delay(this.retryDelay * attempt);
            }
        }
    }

    _isRetryableError(error) {
        const retryableCodes = [408, 429, 500, 502, 503, 504];
        const retryableMessages = ['network error', 'timeout', 'connection failed'];

        if (error.status && retryableCodes.includes(error.status)) return true;
        if (error.message) {
            const message = error.message.toLowerCase();
            return retryableMessages.some(msg => message.includes(msg));
        }

        return false;
    }

    _enhanceError(error, operationName, context) {
        console.warn(`[Repository] Enhancing error for ${operationName}`);

        if (error.status) {
            switch (error.status) {
                case 404:
                    return new NotFoundError(this.entityName, context.id || 'unknown');
                case 409:
                    return new ConflictError(error.message || 'Resource conflict', context);
                case 400:
                    return new ValidationError(error.data?.errors || [error.message]);
                case 401:
                    return new RepositoryError('Authentication required', 'UNAUTHORIZED', context);
                case 403:
                    return new RepositoryError('Access forbidden', 'FORBIDDEN', context);
                case 422:
                    return new ValidationError(error.data?.errors || [error.message]);
            }
        }

        if (error instanceof RepositoryError) return error;

        return new RepositoryError(
            error.message || `${operationName} failed`,
            'OPERATION_FAILED',
            { ...context, originalError: error.name }
        );
    }

    getCachedData(key) {
        const cached = this.cache.get(key);
        console.log(`[Cache] Get key: ${key}`, cached);

        if (!cached) return null;

        const isExpired = Date.now() - cached.timestamp > this.cacheTimeout;
        if (isExpired) {
            console.log(`[Cache] Expired key: ${key}`);
            this.cache.delete(key);
            return null;
        }

        return cached.data;
    }

    setCachedData(key, data, customTimeout = null) {
        this.cache.set(key, {
            data,
            timestamp: Date.now(),
            timeout: customTimeout || this.cacheTimeout
        });
        console.log(`[Cache] Set key: ${key}`, data);
    }

    clearCacheEntry(key) {
        this.cache.delete(key);
        console.log(`[Cache] Cleared key: ${key}`);
    }

    clearCache() {
        this.cache.clear();
        console.log('[Cache] All entries cleared');
    }

    invalidateCache(pattern) {
        const regex = pattern instanceof RegExp ? pattern : new RegExp(pattern);
        let count = 0;

        for (const key of this.cache.keys()) {
            if (regex.test(key)) {
                this.cache.delete(key);
                count++;
            }
        }

        console.log(`[Cache] Invalidated ${count} entries matching pattern: ${pattern}`);
    }

    transformResponse(data, transformer) {
        if (!transformer) return data;

        const result = Array.isArray(data) ? data.map(item => transformer(item)) : transformer(data);
        console.log(`[Transform] Data transformed:`, result);

        return result;
    }

    async handlePagination(apiCall, params = {}) {
        return this.handleOperation(async () => {
            const { page = 1, limit = 10, ...otherParams } = params;

            console.log('[Pagination] Fetching page:', page, 'Limit:', limit);

            const response = await apiCall({
                page,
                limit,
                ...otherParams
            }).unwrap();

            console.log('[Pagination] Response:', response);

            return {
                data: response.data || response.items || response,
                pagination: {
                    currentPage: response.currentPage || page,
                    totalPages: response.totalPages || 1,
                    totalItems: response.totalItems || response.total || 0,
                    itemsPerPage: response.itemsPerPage || limit,
                    hasNextPage: response.hasNextPage || false,
                    hasPreviousPage: response.hasPreviousPage || false
                }
            };
        }, 'Paginated Query');
    }

    async handleFilterAndSort(apiCall, options = {}) {
        return this.handleOperation(async () => {
            const {
                filters = {},
                sort = {},
                search = '',
                ...otherOptions
            } = options;

            const queryParams = {
                ...filters,
                ...this.buildSortParams(sort),
                ...(search && { search }),
                ...otherOptions
            };

            console.log('[Filter/Sort] Query Params:', queryParams);

            return await apiCall(queryParams).unwrap();
        }, 'Filter and Sort');
    }

    buildSortParams(sort) {
        const { field, direction = 'asc' } = sort;
        if (!field) return {};

        const sortParams = {
            sortBy: field,
            sortOrder: direction
        };

        console.log('[Sort] Sort Params:', sortParams);
        return sortParams;
    }

    async retryOperation(operation, maxRetries = 3, baseDelay = 1000) {
        let lastError;

        for (let attempt = 0; attempt <= maxRetries; attempt++) {
            try {
                console.log(`[Retry] Attempt ${attempt + 1}`);
                return await operation();
            } catch (error) {
                lastError = error;
                console.warn(`[Retry] Error on attempt ${attempt + 1}:`, error);

                if (error.status >= 400 && error.status < 500) {
                    throw error;
                }

                if (attempt < maxRetries) {
                    const delay = baseDelay * Math.pow(2, attempt);
                    console.log(`[Retry] Waiting ${delay}ms before next attempt...`);
                    await this.delay(delay);
                }
            }
        }

        throw lastError;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async batchOperations(operations, batchSize = 5) {
        const results = [];

        console.log(`[Batch] Executing ${operations.length} operations in batches of ${batchSize}`);

        for (let i = 0; i < operations.length; i += batchSize) {
            const batch = operations.slice(i, i + batchSize);
            const batchResults = await Promise.allSettled(
                batch.map(op => this.handleOperation(op))
            );
            results.push(...batchResults);
        }

        return results;
    }

    validateRequiredFields(data, requiredFields) {
        const missingFields = requiredFields.filter(field => {
            const value = data[field];
            return value === undefined || value === null || value === '';
        });

        if (missingFields.length > 0) {
            console.warn(`[Validation] Missing required fields: ${missingFields.join(', ')}`);
            throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
        }

        console.log('[Validation] All required fields present.');
    }

    sanitizeData(data) {
        const sanitized = {};

        for (const [key, value] of Object.entries(data)) {
            if (value !== undefined && value !== null) {
                sanitized[key] = typeof value === 'string' ? value.trim() : value;
            }
        }

        console.log('[Sanitize] Sanitized data:', sanitized);
        return sanitized;
    }

    buildCacheKey(prefix, identifier) {
        if (typeof identifier === 'object') {
            identifier = JSON.stringify(identifier);
        }

        const key = `${prefix}:${identifier}`;
        console.log('[Cache] Built key:', key);
        return key;
    }

    isDataStale(timestamp, maxAge = this.cacheTimeout) {
        const isStale = Date.now() - timestamp > maxAge;
        console.log(`[Cache] Data stale: ${isStale}`);
        return isStale;
    }

    getCacheStats() {
        const stats = {
            size: this.cache.size,
            keys: Array.from(this.cache.keys()),
            memory: this.estimateCacheMemory()
        };

        console.log('[Cache] Stats:', stats);
        return stats;
    }

    estimateCacheMemory() {
        let totalSize = 0;

        for (const [key, value] of this.cache.entries()) {
            totalSize += key.length * 2;
            totalSize += JSON.stringify(value).length * 2;
        }

        return totalSize;
    }
}
