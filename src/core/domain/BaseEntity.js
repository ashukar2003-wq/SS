/**
 * Base Entity Class
 * Provides common functionality for all domain entities
 * Part of the Domain Layer in Clean Architecture
 */
export class BaseEntity {
    constructor(data = {}) {
        this.id = data.id || null;
        this.createdAt = data.createdAt ? new Date(data.createdAt) : null;
        this.updatedAt = data.updatedAt ? new Date(data.updatedAt) : null;
        this.version = data.version || 1;
    }

    /**
     * Check if entity is new (not persisted)
     * @returns {boolean}
     */
    isNew() {
        return !this.id;
    }

    /**
     * Check if entity is persisted
     * @returns {boolean}
     */
    isPersisted() {
        return !!this.id;
    }

    /**
     * Get entity age in milliseconds
     * @returns {number|null}
     */
    getAge() {
        return this.createdAt ? Date.now() - this.createdAt.getTime() : null;
    }

    /**
     * Check if entity was updated recently
     * @param {number} thresholdMs - Threshold in milliseconds
     * @returns {boolean}
     */
    isRecentlyUpdated(thresholdMs = 5 * 60 * 1000) { // 5 minutes default
        if (!this.updatedAt) return false;
        return Date.now() - this.updatedAt.getTime() < thresholdMs;
    }

    /**
     * Convert entity to plain object for serialization
     * @returns {Object}
     */
    toJSON() {
        return {
            id: this.id,
            createdAt: this.createdAt?.toISOString(),
            updatedAt: this.updatedAt?.toISOString(),
            version: this.version
        };
    }

    /**
     * Create a copy of the entity with updated data
     * @param {Object} updates - Updates to apply
     * @returns {BaseEntity}
     */
    update(updates) {
        const UpdatedClass = this.constructor;
        return new UpdatedClass({
            ...this.toJSON(),
            ...updates,
            updatedAt: new Date().toISOString(),
            version: this.version + 1
        });
    }

    /**
     * Validate entity data
     * Override in subclasses for specific validation
     * @returns {Object} Validation result
     */
    validate() {
        const errors = [];

        if (this.isPersisted() && !this.id) {
            errors.push('Persisted entity must have an ID');
        }

        if (this.updatedAt && this.createdAt && this.updatedAt < this.createdAt) {
            errors.push('Updated date cannot be before created date');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Check equality with another entity
     * @param {BaseEntity} other - Other entity to compare
     * @returns {boolean}
     */
    equals(other) {
        if (!other || !(other instanceof BaseEntity)) return false;
        if (!this.id || !other.id) return false;
        return this.id === other.id && this.constructor === other.constructor;
    }

    /**
     * Clone the entity
     * @returns {BaseEntity}
     */
    clone() {
        const CloneClass = this.constructor;
        return new CloneClass(this.toJSON());
    }
}
