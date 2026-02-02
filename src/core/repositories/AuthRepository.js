import { LoginCredentials, OtpVerification, PasswordResetRequest, User } from '../models/Auth.js';
import { BaseRepository } from './BaseRepository.js';

/**
 * Repository for authentication-related data operations
 * Following the Repository pattern, this class encapsulates all data access logic
 * It serves as an abstraction layer between the data source and the application
 */
export class AuthRepository extends BaseRepository {
    /**
     * Create a new AuthRepository instance
     * @param {Object} apiService - The API service containing auth-related API methods
     */
    constructor(apiService) {
        super(apiService);
    }

    /**
     * Authenticate user with credentials
     * @param {Object|LoginCredentials} credentials - Login credentials
     * @returns {Promise<Object>} Authentication result with user and tokens
     */
    async login(credentials) {
        return this.handleOperation(async () => {
            // Handle both raw credentials and model instances
            const loginData = credentials instanceof LoginCredentials
                ? credentials.toApiFormat()
                : credentials;

            const response = await this.apiService.login(loginData).unwrap();

            // Transform API response to domain model
            return {
                user: User.fromApiResponse(response.user),
                token: response.token,
                refreshToken: response.refreshToken,
                expiresIn: response.expiresIn,
                sessionId: response.sessionId,
                success: true
            };
        }, 'Login');
    }

    /**
     * Logout current user
     * @returns {Promise<Object>} Logout result
     */
    // async logout() {
    //     return this.handleOperation(async () => {
    //         await this.apiService.logout().unwrap();
    //         this.clearCache(); // Clear any cached auth data
    //         return { success: true };
    //     }, 'Logout');
    // }

    /**
     * Refresh authentication token
     * @param {string} refreshToken - Refresh token
     * @returns {Promise<Object>} New access and refresh tokens
     */
    async refreshToken(refreshToken) {
        try {
            const response = await this.apiService.refreshToken(refreshToken).unwrap();
            return {
                token: response.token,
                refreshToken: response.refreshToken,
            };
        } catch (error) {
            console.error('Token refresh error:', error);
            throw new Error('Failed to refresh token');
        }
    }

    /**
     * Request password reset
     * @param {string|PasswordResetRequest} email - User's email or PasswordResetRequest object
     * @returns {Promise<Object>} Result of the password reset request
     */
    async requestPasswordReset(email) {
        try {
            const request = email instanceof PasswordResetRequest
                ? email
                : new PasswordResetRequest(email);

            const validation = request.validate();
            if (!validation.isValid) {
                throw new Error(validation.error);
            }

            await this.apiService.requestPasswordReset(request.email).unwrap();
            return { success: true };
        } catch (error) {
            console.error('Password reset request error:', error);
            throw new Error(error.data?.message || 'Failed to request password reset');
        }
    }

    /**
     * Verify OTP for password reset
     * @param {string} email - User's email
     * @param {string} otp - One-time password
     * @returns {Promise<Object>} Result of the OTP verification
     */
    async verifyOtp(email, otp) {
        try {
            const verification = new OtpVerification(email, otp);
            const validation = verification.validate();

            if (!validation.isValid) {
                throw new Error(Object.values(validation.errors)[0]);
            }

            const response = await this.apiService.verifyOtp({ email, otp }).unwrap();
            return {
                success: true,
                resetToken: response.resetToken,
            };
        } catch (error) {
            console.error('OTP verification error:', error);
            throw new Error(error.data?.message || 'Invalid OTP');
        }
    }

    /**
     * Reset password with token
     * @param {string} token - Password reset token
     * @param {string} newPassword - New password
     * @returns {Promise<Object>} Result of the password reset
     */
    async resetPassword(token, newPassword) {
        try {
            if (!token || !newPassword) {
                throw new Error('Token and password are required');
            }

            if (newPassword.length < 6) {
                throw new Error('Password must be at least 6 characters long');
            }

            await this.apiService.resetPassword({ token, password: newPassword }).unwrap();
            return { success: true };
        } catch (error) {
            console.error('Password reset error:', error);
            throw new Error(error.data?.message || 'Failed to reset password');
        }
    }

    /**
     * Register new user (if registration is enabled)
     * @param {Object} userData - User data for registration
     * @returns {Promise<Object>} Registration result with user and tokens
     */
    async register(userData) {
        try {
            const response = await this.apiService.register(userData).unwrap();
            return {
                user: User.fromApiResponse(response.user),
                token: response.token,
                refreshToken: response.refreshToken,
            };
        } catch (error) {
            console.error('Registration error:', error);
            throw new Error(error.data?.message || 'Registration failed');
        }
    }

    /**
     * Check if user has permission
     * @param {User} user - User object
     * @param {string} permission - Permission string
     * @returns {boolean} True if user has the permission, false otherwise
     */
    hasPermission(user, permission) {
        return user && user.hasPermission(permission);
    }

    /**
     * Check if user has role
     * @param {User} user - User object
     * @param {...string} roles - Role strings
     * @returns {boolean} True if user has at least one of the roles, false otherwise
     */
    hasRole(user, ...roles) {
        return user && user.hasRole(...roles);
    }

    /**
     * Validate token expiration
     * @param {string} token - Token to validate
     * @returns {boolean} True if token is valid (not expired), false otherwise
     */
    isTokenValid(token) {
        if (!token) return false;

        try {
            // Basic JWT validation (you might want to use a proper JWT library)
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.exp * 1000 > Date.now();
        } catch {
            return false;
        }
    }
}
