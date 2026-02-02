/**
 * Value Object Base Class
 * Immutable objects that represent domain concepts without identity
 * Part of the Domain Layer in Clean Architecture
 */
export class ValueObject {
    constructor(value) {
        // Make the object immutable
        Object.freeze(this);
    }

    /**
     * Check equality with another value object
     * @param {ValueObject} other - Other value object
     * @returns {boolean}
     */
    equals(other) {
        if (!other || this.constructor !== other.constructor) {
            return false;
        }

        return this._compareValues(other);
    }

    /**
     * Compare values - override in subclasses
     * @param {ValueObject} other - Other value object
     * @returns {boolean}
     * @protected
     */
    _compareValues(other) {
        // Default implementation - deep equality check
        return JSON.stringify(this.toJSON()) === JSON.stringify(other.toJSON());
    }

    /**
     * Convert to plain object
     * @returns {Object}
     */
    toJSON() {
        const result = {};
        for (const key of Object.keys(this)) {
            if (!key.startsWith('_')) { // Don't include private properties
                result[key] = this[key];
            }
        }
        return result;
    }

    /**
     * Validate the value object
     * @returns {Object} Validation result
     */
    validate() {
        return {
            isValid: true,
            errors: []
        };
    }

    /**
     * Get string representation
     * @returns {string}
     */
    toString() {
        return JSON.stringify(this.toJSON());
    }
}

/**
 * Email Value Object
 */
export class Email extends ValueObject {
    constructor(value) {
        super();
        this.value = value?.toString().toLowerCase().trim() || '';
        Object.freeze(this);
    }

    validate() {
        const errors = [];
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!this.value) {
            errors.push('Email is required');
        } else if (!emailRegex.test(this.value)) {
            errors.push('Invalid email format');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    _compareValues(other) {
        return this.value === other.value;
    }

    toString() {
        return this.value;
    }
}

/**
 * Phone Number Value Object
 */
export class PhoneNumber extends ValueObject {
    constructor(value) {
        super();
        this.value = value?.toString().replace(/\D/g, '') || ''; // Keep only digits
        Object.freeze(this);
    }

    validate() {
        const errors = [];

        if (!this.value) {
            errors.push('Phone number is required');
        } else if (this.value.length < 10) {
            errors.push('Phone number must be at least 10 digits');
        } else if (this.value.length > 15) {
            errors.push('Phone number cannot exceed 15 digits');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    _compareValues(other) {
        return this.value === other.value;
    }

    /**
     * Format phone number for display
     * @returns {string}
     */
    format() {
        if (this.value.length === 10) {
            return this.value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
        }
        return this.value;
    }

    toString() {
        return this.format();
    }
}

/**
 * Money Value Object
 */
export class Money extends ValueObject {
    constructor(amount, currency = 'USD') {
        super();
        this.amount = parseFloat(amount) || 0;
        this.currency = currency.toUpperCase();
        Object.freeze(this);
    }

    validate() {
        const errors = [];

        if (this.amount < 0) {
            errors.push('Amount cannot be negative');
        }

        if (!this.currency || this.currency.length !== 3) {
            errors.push('Currency must be a valid 3-letter code');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    _compareValues(other) {
        return this.amount === other.amount && this.currency === other.currency;
    }

    /**
     * Add money
     * @param {Money} other - Other money object
     * @returns {Money}
     */
    add(other) {
        if (this.currency !== other.currency) {
            throw new Error('Cannot add money with different currencies');
        }
        return new Money(this.amount + other.amount, this.currency);
    }

    /**
     * Subtract money
     * @param {Money} other - Other money object
     * @returns {Money}
     */
    subtract(other) {
        if (this.currency !== other.currency) {
            throw new Error('Cannot subtract money with different currencies');
        }
        return new Money(this.amount - other.amount, this.currency);
    }

    /**
     * Format for display
     * @returns {string}
     */
    format() {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: this.currency
        }).format(this.amount);
    }

    toString() {
        return this.format();
    }
}

/**
 * Date Range Value Object
 */
export class DateRange extends ValueObject {
    constructor(startDate, endDate) {
        super();
        this.startDate = startDate instanceof Date ? startDate : new Date(startDate);
        this.endDate = endDate instanceof Date ? endDate : new Date(endDate);
        Object.freeze(this);
    }

    validate() {
        const errors = [];

        if (!(this.startDate instanceof Date) || isNaN(this.startDate)) {
            errors.push('Start date must be a valid date');
        }

        if (!(this.endDate instanceof Date) || isNaN(this.endDate)) {
            errors.push('End date must be a valid date');
        }

        if (this.startDate && this.endDate && this.startDate > this.endDate) {
            errors.push('Start date cannot be after end date');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Get duration in milliseconds
     * @returns {number}
     */
    getDuration() {
        return this.endDate.getTime() - this.startDate.getTime();
    }

    /**
     * Get duration in days
     * @returns {number}
     */
    getDurationInDays() {
        return Math.ceil(this.getDuration() / (24 * 60 * 60 * 1000));
    }

    /**
     * Check if date is within range
     * @param {Date} date - Date to check
     * @returns {boolean}
     */
    contains(date) {
        const checkDate = date instanceof Date ? date : new Date(date);
        return checkDate >= this.startDate && checkDate <= this.endDate;
    }

    _compareValues(other) {
        return this.startDate.getTime() === other.startDate.getTime() &&
               this.endDate.getTime() === other.endDate.getTime();
    }
}
