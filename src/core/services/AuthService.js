import { BaseService } from './BaseService.js';


import { useDispatch } from 'react-redux'; // Import useDispatch from react-redux
/**
 * Authentication Service
 * Encapsulates business logic for authentication operations
 * Part of the Domain Layer - handles complex business rules and workflows
 */
export class AuthService extends BaseService {
    constructor(authRepository) {
        super(authRepository);
        this.sessionTimeout = 30 * 60 * 1000; // 30 minutes
        this.maxLoginAttempts = 5;
        this.lockoutDuration = 15 * 60 * 1000; // 15 minutes
    }

    /**
     * Authenticate user with business logic validation
     * @param {Object} credentials - User credentials
     * @returns {Promise<Object>} Authentication result
     */
    async authenticateUser(credentials) {
        console.log(credentials)
        return this.handleOperation(async () => {
            // Business logic: validate credentials format
            const validation = this.validateLoginCredentials(credentials);
            if (!validation.isValid) {
                throw new Error(validation.errors.join(', '));
            }

            // Business logic: check if account is locked
            await this.checkAccountLockout(credentials.username);

            // Delegate to repository for data access
            const result = await this.repository.login(credentials);

            // Business logic: update login tracking
            await this.trackSuccessfulLogin(credentials.username);

            // Business logic: setup session
            const sessionData = this.setupSession(result);

            return {
                ...result,
                session: sessionData
            };
        }, 'User Authentication');
    }

    /**
     * Logout user with cleanup
     * @returns {Promise<Object>} Logout result
     */
    async logoutUser() {
        
        return this.handleOperation(async () => {
            // Business logic: cleanup session
            await this.cleanupSession();

            // Delegate to repository
            // const result = await this.repository.logout();

            // return result;
        }, 'User Logout');
    }

    /**
     * Refresh authentication token
     * @param {string} refreshToken - Current refresh token
     * @returns {Promise<Object>} New tokens
     */
    async refreshUserToken(refreshToken) {
        return this.handleOperation(async () => {
            // Business logic: validate token format
            if (!this.isValidTokenFormat(refreshToken)) {
                throw new Error('Invalid refresh token format');
            }

            // Business logic: check token expiry
            if (this.isTokenExpired(refreshToken)) {
                throw new Error('Refresh token has expired');
            }

            // Delegate to repository
            const result = await this.repository.refreshToken(refreshToken);

            return result;
        }, 'Token Refresh');
    }

    /**
     * Request password reset with business validation
     * @param {string} email - User email
     * @returns {Promise<Object>} Password reset result
     */
    async requestPasswordReset(email) {
        return this.handleOperation(async () => {
            // Business logic: validate email format
            if (!this.isValidEmail(email)) {
                throw new Error('Invalid email format');
            }

            // Business logic: check rate limiting
            await this.checkPasswordResetRateLimit(email);

            // Delegate to repository
            const result = await this.repository.requestPasswordReset(email);

            // Business logic: track password reset request
            await this.trackPasswordResetRequest(email);

            return result;
        }, 'Password Reset Request');
    }

    /**
     * Verify OTP with business logic
     * @param {string} email - User email
     * @param {string} otp - OTP code
     * @returns {Promise<Object>} OTP verification result
     */
    async verifyOTP(email, otp) {
        return this.handleOperation(async () => {
            // Business logic: validate OTP format
            if (!this.isValidOTPFormat(otp)) {
                throw new Error('Invalid OTP format');
            }

            // Business logic: check OTP attempts
            await this.checkOTPAttempts(email);

            // Delegate to repository
            const result = await this.repository.verifyOtp(email, otp);

            return result;
        }, 'OTP Verification');
    }

    /**
     * Reset password with new password
     * @param {string} token - Reset token
     * @param {string} newPassword - New password
     * @returns {Promise<Object>} Password reset result
     */
    async resetPassword(token, newPassword) {
        return this.handleOperation(async () => {
            // Business logic: validate password strength
            const passwordValidation = this.validatePasswordStrength(newPassword);
            if (!passwordValidation.isValid) {
                throw new Error(passwordValidation.errors.join(', '));
            }

            // Delegate to repository
            const result = await this.repository.resetPassword(token, newPassword);

            return result;
        }, 'Password Reset');
    }

    /**
     * Get current user with session validation
     * @returns {Promise<Object>} Current user data
     */
    async getCurrentUser() {
        return this.handleOperation(async () => {
            // Business logic: validate session
            if (!this.isSessionValid()) {
                throw new Error('Session has expired');
            }

            // Delegate to repository
            const user = await this.repository.getCurrentUser();

            return user;
        }, 'Get Current User');
    }

    // Business Logic Helper Methods

    /**
     * Validate login credentials format
     * @param {Object} credentials - Login credentials
     * @returns {Object} Validation result
     */
    // validateLoginCredentials(credentials) {
    //     const errors = [];

    //     if (!credentials.username || credentials.username.trim().length === 0) {
    //         errors.push('Username is required');
    //     }

    //     if (!credentials.password || credentials.password.length === 0) {
    //         errors.push('Password is required');
    //     }

    //     if (credentials.username && credentials.username.length < 3) {
    //         errors.push('Username must be at least 3 characters long');
    //     }

    //     return {
    //         isValid: errors.length === 0,
    //         errors
    //     };
    // }


    validateLoginCredentials(credentials) {
    const errors = [];

    // Validate email
    if (!credentials.email || credentials.email.trim().length === 0) {
        errors.push('Email is required');
    } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
        errors.push('Email format is invalid');
    }

    // Validate password
    if (!credentials.password || credentials.password.length === 0) {
        errors.push('Password is required');
    } else if (credentials.password.length < 6) {
        errors.push('Password must be at least 6 characters long');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}


    /**
     * Validate password strength
     * @param {string} password - Password to validate
     * @returns {Object} Validation result
     */
    validatePasswordStrength(password) {
        const errors = [];

        if (!password || password.length < 8) {
            errors.push('Password must be at least 8 characters long');
        }

        if (!/(?=.*[a-z])/.test(password)) {
            errors.push('Password must contain at least one lowercase letter');
        }

        if (!/(?=.*[A-Z])/.test(password)) {
            errors.push('Password must contain at least one uppercase letter');
        }

        if (!/(?=.*\d)/.test(password)) {
            errors.push('Password must contain at least one number');
        }

        if (!/(?=.*[@$!%*?&])/.test(password)) {
            errors.push('Password must contain at least one special character');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }

    /**
     * Check if email format is valid
     * @param {string} email - Email to validate
     * @returns {boolean} Is valid email
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Check if OTP format is valid
     * @param {string} otp - OTP to validate
     * @returns {boolean} Is valid OTP
     */
    isValidOTPFormat(otp) {
        // Assuming 6-digit OTP
        return /^\d{6}$/.test(otp);
    }

    /**
     * Check if token format is valid
     * @param {string} token - Token to validate
     * @returns {boolean} Is valid token format
     */
    isValidTokenFormat(token) {
        if (!token || typeof token !== 'string') return false;
        // Basic JWT format check (header.payload.signature)
        return token.split('.').length === 3;
    }

    /**
     * Check if token is expired
     * @param {string} token - Token to check
     * @returns {boolean} Is token expired
     */
    isTokenExpired(token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.exp * 1000 <= Date.now();
        } catch {
            return true;
        }
    }

    /**
     * Setup user session
     * @param {Object} authResult - Authentication result
     * @returns {Object} Session data
     */
    setupSession(authResult) {
        const sessionId = this.generateSessionId();
        const expiresAt = Date.now() + this.sessionTimeout;

        return {
            sessionId,
            expiresAt,
            userId: authResult.user?.id,
            loginTime: Date.now()
        };
    }

    /**
     * Check if current session is valid
     * @returns {boolean} Is session valid
     */
    isSessionValid() {
        // This would check against stored session data
        // For now, return true - implement with actual session storage
        return true;
    }

    /**
     * Generate unique session ID
     * @returns {string} Session ID
     */
    generateSessionId() {
        return `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Cleanup session data
     * @returns {Promise<void>}
     */
    async cleanupSession() {
      // Implement session cleanup logic
      // Clear localStorage, sessionStorage, etc.
      const dispatch = useDispatch(); // Get dispatch function from react-redux
      dispatch(logout);
    }

    /**
     * Check account lockout status
     * @param {string} username - Username to check
     * @returns {Promise<void>}
     */
    async checkAccountLockout(username) {
        // Implement account lockout checking logic
        // This would typically check against a database or cache
    }

    /**
     * Track successful login
     * @param {string} username - Username
     * @returns {Promise<void>}
     */
    async trackSuccessfulLogin(username) {
        // Implement login tracking logic
        // Reset failed attempt counters, update last login time, etc.
    }

    /**
     * Check password reset rate limiting
     * @param {string} email - Email to check
     * @returns {Promise<void>}
     */
    async checkPasswordResetRateLimit(email) {
        // Implement rate limiting logic
        // Check if user has exceeded password reset requests in a time window
    }

    /**
     * Track password reset request
     * @param {string} email - Email
     * @returns {Promise<void>}
     */
    async trackPasswordResetRequest(email) {
        // Implement password reset request tracking
    }

    /**
     * Check OTP attempts
     * @param {string} email - Email to check
     * @returns {Promise<void>}
     */
    async checkOTPAttempts(email) {
        // Implement OTP attempt tracking and limiting
    }
}
