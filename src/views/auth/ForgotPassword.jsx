import { useEffect, useState } from 'react';
import { FeatureShowcase, ForgotPasswordForm } from '../../features/auth/components/index.js';

/**
 * Forgot Password view component
 * Uses the componentized forgot password form with stepper flow
 */
function ForgotPassword() {
    const [animate, setAnimate] = useState(false);

    // Trigger animations after initial render
    useEffect(() => {
        setAnimate(true);
    }, []);

    return (
        <>
            {/* Left Panel - Feature Showcase */}
           

                <div className="w-full max-w-md mx-auto">
                    <ForgotPasswordForm animate={animate} />
                </div>
           
        </>
    );
}

export default ForgotPassword;
