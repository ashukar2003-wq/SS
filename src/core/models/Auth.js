import { BaseEntity } from '../domain/BaseEntity.js';
import { Email } from '../domain/ValueObjects.js';

/**
 * User Entity - Enhanced with domain layer support
 * Represents authenticated user data with proper validation and business logic
 */
export class User extends BaseEntity {
    constructor(data = {}) {
        super(data);
        
        this.username = data.username || '';
        this.email = new Email(data.email);
        this.firstName = data.firstName || '';
        this.lastName = data.lastName || '';
        this.role = data.role || 'user';
        this.permissions = Array.isArray(data.permissions) ? data.permissions : [];
        this.avatar = data.avatar || null;
        this.isActive = data.isActive !== false; // Default to true
        this.lastLogin = data.lastLogin ? new Date(data.lastLogin) : null;
        this.department = data.department || null;
        this.phoneNumber = data.phoneNumber || null;
        this.employeeId = data.employeeId || null;
    }

    /**
     * Get user's full name
     */
    get fullName() {
        return `${this.firstName || ''} ${this.lastName || ''}`.trim() || this.username;
    }

    /**
     * Get user's initials for avatar
     */
    get initials() {
        if (this.firstName && this.lastName) {
            return `${this.firstName[0]}${this.lastName[0]}`.toUpperCase();
        }
        return this.username.slice(0, 2).toUpperCase();
    }

    /**
     * Validate user data
     * @returns {Object} Validation result
     */
    validate() {
        const baseValidation = super.validate();
        const errors = [...baseValidation.errors];

        if (!this.username || this.username.trim().length < 3) {
            errors.push('Username must be at least 3 characters long');
        }

        const emailValidation = this.email.validate();
        if (!emailValidation.isValid) {
            errors.push(...emailValidation.errors);
        }

        if (!this.firstName || this.firstName.trim().length < 1) {
            errors.push('First name is required');
        }

        if (!this.lastName || this.lastName.trim().length < 1) {
            errors.push('Last name is required');
        }

        if (!this.role) {
            errors.push('Role is required');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Convert to JSON for serialization
     * @returns {Object}
     */
    toJSON() {
        return {
            ...super.toJSON(),
            username: this.username,
            email: this.email.toString(),
            firstName: this.firstName,
            lastName: this.lastName,
            role: this.role,
            permissions: this.permissions,
            avatar: this.avatar,
            isActive: this.isActive,
            lastLogin: this.lastLogin?.toISOString(),
            department: this.department,
            phoneNumber: this.phoneNumber,
            employeeId: this.employeeId
        };
    }

    /**
     * Check if user has a specific permission
     */
    hasPermission(permission) {
        return this.permissions.includes(permission);
    }

    /**
     * Check if user has any of the specified roles
     */
    hasRole(...roles) {
        return roles.includes(this.role);
    }

    /**
     * Create User instance from API response
     */
    static fromApiResponse(apiData) {
        return new User(apiData);
    }

    /**
     * Convert to plain object for storage
     */
    toPlainObject() {
        return {
            id: this.id,
            username: this.username,
            email: this.email,
            firstName: this.firstName,
            lastName: this.lastName,
            role: this.role,
            permissions: this.permissions,
            avatar: this.avatar,
            isActive: this.isActive,
            lastLogin: this.lastLogin?.toISOString(),
        };
    }
}

/**
 * Authentication state model
 */
export class AuthState {
    constructor({
        user = null,
        token = null,
        refreshToken = null,
        isAuthenticated = false,
        isLoading = false,
        error = null,
        permissions = [],
        roles = [],
        loginResponse = null,
        expiresIn = null,
        loginTime = null,
        sessionId = null,
        isInitialized = false,
    }) {
        this.user = user;
        this.token = token;
        this.refreshToken = refreshToken;
        this.isAuthenticated = isAuthenticated;
        this.isLoading = isLoading;
        this.error = error;
        this.permissions = permissions;
        this.roles = roles;
        this.loginResponse = loginResponse;
        this.expiresIn = expiresIn;
        this.loginTime = loginTime;
        this.sessionId = sessionId;
        this.isInitialized = isInitialized;
    }

    /**
     * Create initial auth state
     */
    static initial() {
        return new AuthState({});
    }

    /**
     * Create authenticated state
     */
    static authenticated(user, token, refreshToken = null, loginResponse = null) {
        return new AuthState({
            user,
            token,
            refreshToken,
            isAuthenticated: true,
            isLoading: false,
            error: null,
            permissions: user?.permissions || [],
            loginResponse,
            expiresIn: loginResponse?.expiresIn,
            loginTime: Date.now(),
            sessionId: loginResponse?.sessionId,
        });
    }

    /**
     * Create loading state
     */
    static loading() {
        return new AuthState({
            isLoading: true,
            error: null,
        });
    }

    /**
     * Create error state
     */
    static error(error) {
        return new AuthState({
            isLoading: false,
            error,
            isAuthenticated: false,
        });
    }

    /**
     * Convert to plain object for Redux store
     */
    toPlainObject() {
        return {
            user: this.user instanceof User ? this.user.toPlainObject() : this.user,
            token: this.token,
            refreshToken: this.refreshToken,
            isAuthenticated: this.isAuthenticated,
            isLoading: this.isLoading,
            error: this.error,
            permissions: this.permissions,
            roles: this.roles,
            loginResponse: this.loginResponse,
            expiresIn: this.expiresIn,
            loginTime: this.loginTime,
            sessionId: this.sessionId,
            isInitialized: this.isInitialized,
        };
    }
}

/**
 * Login credentials model
 */
// export class LoginCredentials {
//     constructor(username, password, rememberMe = false) {
//         this.username = username;
//         this.password = password;
//         this.rememberMe = rememberMe;
//     }

//     /**
//      * Validate credentials
//      */
//     validate() {
//         const errors = {};

//         if (!this.username) {
//             errors.username = 'Username is required';
//         } else if (!/\S+@\S+\.\S+/.test(this.username)) {
//             errors.username = 'Username is invalid';
//         }

//         if (!this.password) {
//             errors.password = 'Password is required';
//         } else if (this.password.length < 6) {
//             errors.password = 'Password must be at least 6 characters';
//         }

//         return {
//             isValid: Object.keys(errors).length === 0,
//             errors,
//         };
//     }

//     /**
//      * Convert to API format
//      */
//     toApiFormat() {
//         return {
//             username: this.username,
//             password: this.password,
//             rememberMe: this.rememberMe,
//         };
//     }
// }



export class LoginCredentials {
    constructor(email, password, rememberMe = false) {
        this.email = email;
        this.password = password;
        this.rememberMe = rememberMe;
    }

    /**
     * Validate credentials
     */
    validate() {
        const errors = {};

        if (!this.email) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(this.email)) {
            errors.email = 'Email is invalid';
        }

        if (!this.password) {
            errors.password = 'Password is required';
        } else if (this.password.length < 6) {
            errors.password = 'Password must be at least 6 characters';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    }

    /**
     * Convert to API format
     */
    toApiFormat() {
        return {
            email: this.email,
            password: this.password,
            rememberMe: this.rememberMe,
        };
    }
}


/**
 * Password reset request model
 */
export class PasswordResetRequest {
    constructor(email) {
        this.email = email;
    }

    validate() {
        if (!this.email) {
            return { isValid: false, error: 'Email is required' };
        }
        if (!/\S+@\S+\.\S+/.test(this.email)) {
            return { isValid: false, error: 'Email is invalid' };
        }
        return { isValid: true };
    }
}

/**
 * OTP verification model
 */
export class OtpVerification {
    constructor(email, otp) {
        this.email = email;
        this.otp = otp;
    }

    validate() {
        const errors = {};

        if (!this.email) {
            errors.email = 'Email is required';
        }

        if (!this.otp) {
            errors.otp = 'OTP is required';
        } else if (!/^\d{6}$/.test(this.otp)) {
            errors.otp = 'OTP must be 6 digits';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors,
        };
    }
}
