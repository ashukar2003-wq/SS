import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Input } from '../../../shared/components/ui/index.js';
import { useToast } from '../../../shared/hooks/useToast.js';
import StepsWid from './updatedForgotPassword/StepsWid.jsx'

/**
 * Enhanced Forgot Password Form Component
 * Pure UI component for password reset functionality
 * 
 * @param {object} props - Component props
 * @param {function} props.onSubmit - Form submission handler
 * @param {boolean} props.loading - Loading state
 * @param {string} props.error - External error message
 * @param {boolean} props.animate - Animation trigger
 */
export const ForgotPasswordForm = ({
    onSubmit,
    loading = false,
    error = '',
    animate = false
}) => {
    const [email, setEmail] = useState('');
    const [validationError, setValidationError] = useState('');

    const { showError } = useToast();

    // Show error toast when error prop changes
    useEffect(() => {
        if (error) {
            showError(error, {
                title: 'Reset Failed',
                duration: 6000
            });
        }
    }, [error, showError]);

    // Handle input changes
    const handleEmailChange = (e) => {
        const value = e.target.value;
        setEmail(value);

        // Clear validation error when user starts typing
        if (validationError) {
            setValidationError('');
        }
    };

    // Form validation
    const validateForm = () => {
        if (!email) {
            setValidationError('Email is required');
            return false;
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setValidationError('Please enter a valid email address');
            return false;
        }

        return true;
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        onSubmit?.({ email });
    };

    return (
        <div className="w-full max-w-md mx-auto">
            {/* Header */}
            <div className={`text-center mb-8 transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} transition-all duration-500`}>
                <h2 className="text-3xl font-bold text-white mb-2">
                    Reset Password
                </h2>
                
            </div>

            {/* Form */}
            {/* <form onSubmit={handleSubmit} className="space-y-6"> */}
                {/* Email Input */}
                {/* <div className={`transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} transition-all duration-500 delay-100`}>
                    <Input
                        label="Email Address"
                        type="email"
                        name="email"
                        value={email}
                        onChange={handleEmailChange}
                        error={validationError}
                        placeholder="Enter your email address"
                        required
                        disabled={loading}
                    />
                </div> */}

                {/* Submit Button */}
                {/* <div className={`transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} transition-all duration-500 delay-300`}>
                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        fullWidth
                        loading={loading}
                        disabled={loading || !email}
                    >
                        {loading ? 'Sending Reset Link...' : 'Send Reset Link'}
                    </Button>
                </div> */}

                {/* Back to Login Link */}
                {/* <div className={`text-center transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} transition-all duration-500 delay-400`}>
                    <Link
                        to="/login"
                        className="inline-flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                    >
                        <svg
                            className="w-4 h-4 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 19l-7-7m0 0l7-7m-7 7h18"
                            />
                        </svg>
                        Back to Login
                    </Link>
                </div> */}
            {/* </form> */}/
            <StepsWid/>
        </div>
    );
};

export default ForgotPasswordForm;
