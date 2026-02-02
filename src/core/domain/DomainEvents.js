/**
 * Domain Events System
 * Implements the Domain Events pattern for loosely coupled communication
 */

/**
 * Base Domain Event
 */
export class DomainEvent {
    constructor(type, payload = {}, metadata = {}) {
        this.id = `${type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        this.type = type;
        this.payload = payload;
        this.metadata = {
            timestamp: new Date().toISOString(),
            source: 'domain',
            ...metadata
        };
        this.version = '1.0';
    }

    /**
     * Create event from plain object
     * @param {Object} data - Event data
     * @returns {DomainEvent}
     */
    static fromJSON(data) {
        return new DomainEvent(data.type, data.payload, data.metadata);
    }

    /**
     * Convert to plain object
     * @returns {Object}
     */
    toJSON() {
        return {
            id: this.id,
            type: this.type,
            payload: this.payload,
            metadata: this.metadata,
            version: this.version
        };
    }
}

/**
 * Domain Event Bus
 * Centralized event management system
 */
class DomainEventBus {
    constructor() {
        this.listeners = new Map();
        this.middleware = [];
        this.eventHistory = [];
        this.maxHistorySize = 1000;
    }

    /**
     * Subscribe to domain events
     * @param {string} eventType - Event type to listen for
     * @param {Function} handler - Event handler function
     * @param {Object} options - Subscription options
     * @returns {Function} Unsubscribe function
     */
    subscribe(eventType, handler, options = {}) {
        const { priority = 0, once = false } = options;

        if (!this.listeners.has(eventType)) {
            this.listeners.set(eventType, []);
        }

        const subscription = {
            handler,
            priority,
            once,
            id: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        };

        const handlers = this.listeners.get(eventType);
        handlers.push(subscription);
        
        // Sort by priority (higher priority first)
        handlers.sort((a, b) => b.priority - a.priority);

        // Return unsubscribe function
        return () => {
            const index = handlers.findIndex(sub => sub.id === subscription.id);
            if (index > -1) {
                handlers.splice(index, 1);
            }
        };
    }

    /**
     * Publish domain event
     * @param {DomainEvent|string} event - Event to publish
     * @param {Object} payload - Event payload (if event is string)
     * @param {Object} metadata - Event metadata (if event is string)
     * @returns {Promise<void>}
     */
    async publish(event, payload = {}, metadata = {}) {
        let domainEvent;
        
        if (typeof event === 'string') {
            domainEvent = new DomainEvent(event, payload, metadata);
        } else if (event instanceof DomainEvent) {
            domainEvent = event;
        } else {
            throw new Error('Event must be a string or DomainEvent instance');
        }

        // Add to history
        this.addToHistory(domainEvent);

        // Apply middleware
        for (const middleware of this.middleware) {
            try {
                await middleware(domainEvent);
            } catch (error) {
                console.error('Domain event middleware error:', error);
            }
        }

        // Get listeners for this event type
        const listeners = this.listeners.get(domainEvent.type) || [];
        const wildcardListeners = this.listeners.get('*') || [];
        const allListeners = [...listeners, ...wildcardListeners];

        // Execute handlers
        const promises = allListeners.map(async (subscription) => {
            try {
                await subscription.handler(domainEvent);
                
                // Remove if it's a one-time subscription
                if (subscription.once) {
                    const handlers = this.listeners.get(domainEvent.type);
                    const index = handlers.findIndex(sub => sub.id === subscription.id);
                    if (index > -1) {
                        handlers.splice(index, 1);
                    }
                }
            } catch (error) {
                console.error(`Error in domain event handler for ${domainEvent.type}:`, error);
            }
        });

        await Promise.all(promises);
    }

    /**
     * Add middleware to event processing
     * @param {Function} middlewareFn - Middleware function
     */
    addMiddleware(middlewareFn) {
        this.middleware.push(middlewareFn);
    }

    /**
     * Remove middleware
     * @param {Function} middlewareFn - Middleware function to remove
     */
    removeMiddleware(middlewareFn) {
        const index = this.middleware.indexOf(middlewareFn);
        if (index > -1) {
            this.middleware.splice(index, 1);
        }
    }

    /**
     * Get event history
     * @param {Object} filters - Filters to apply
     * @returns {Array<DomainEvent>}
     */
    getEventHistory(filters = {}) {
        let events = [...this.eventHistory];

        if (filters.type) {
            events = events.filter(event => event.type === filters.type);
        }

        if (filters.since) {
            const since = new Date(filters.since);
            events = events.filter(event => new Date(event.metadata.timestamp) >= since);
        }

        if (filters.limit) {
            events = events.slice(-filters.limit);
        }

        return events;
    }

    /**
     * Clear event history
     */
    clearHistory() {
        this.eventHistory = [];
    }

    /**
     * Add event to history
     * @param {DomainEvent} event - Event to add
     * @private
     */
    addToHistory(event) {
        this.eventHistory.push(event);
        
        // Maintain history size limit
        if (this.eventHistory.length > this.maxHistorySize) {
            this.eventHistory = this.eventHistory.slice(-this.maxHistorySize);
        }
    }

    /**
     * Get listener count for event type
     * @param {string} eventType - Event type
     * @returns {number}
     */
    getListenerCount(eventType) {
        const listeners = this.listeners.get(eventType) || [];
        return listeners.length;
    }

    /**
     * Remove all listeners for event type
     * @param {string} eventType - Event type
     */
    removeAllListeners(eventType) {
        this.listeners.delete(eventType);
    }

    /**
     * Clear all listeners and middleware
     */
    clear() {
        this.listeners.clear();
        this.middleware = [];
        this.eventHistory = [];
    }
}

// Create singleton instance
export const eventBus = new DomainEventBus();

/**
 * Predefined Domain Events
 */
export const DomainEvents = {
    // User Events
    USER_AUTHENTICATED: 'user.authenticated',
    USER_LOGOUT: 'user.logout',
    USER_PROFILE_UPDATED: 'user.profile.updated',
    
    // Dashboard Events
    DASHBOARD_DATA_REFRESHED: 'dashboard.data.refreshed',
    DASHBOARD_STATS_UPDATED: 'dashboard.stats.updated',
    
    // Patient Events
    PATIENT_ADMITTED: 'patient.admitted',
    PATIENT_DISCHARGED: 'patient.discharged',
    PATIENT_UPDATED: 'patient.updated',
    
    // Appointment Events
    APPOINTMENT_CREATED: 'appointment.created',
    APPOINTMENT_UPDATED: 'appointment.updated',
    APPOINTMENT_CANCELLED: 'appointment.cancelled',
    APPOINTMENT_COMPLETED: 'appointment.completed',
    
    // System Events
    ERROR_OCCURRED: 'system.error.occurred',
    CACHE_INVALIDATED: 'system.cache.invalidated',
    DATA_SYNCHRONIZED: 'system.data.synchronized'
};

/**
 * Event Publishing Utilities
 */
export const publishEvent = (type, payload, metadata) => {
    return eventBus.publish(type, payload, metadata);
};

export const subscribeToEvent = (type, handler, options) => {
    return eventBus.subscribe(type, handler, options);
};

export const subscribeToAllEvents = (handler, options) => {
    return eventBus.subscribe('*', handler, options);
};
