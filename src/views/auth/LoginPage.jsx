// import { useEffect, useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { setCredentials } from '../../core/store/slices/authSlice.js';
// import { FeatureShowcase } from '../../features/auth/components/FeatureShowcase.jsx'
// import LoginForm from '../../features/auth/components/LoginForm.jsx';
// import { useAuth } from '../../shared/hooks/useAuth.js';
// import { useToast } from '../../shared/hooks/useToast.js';

// /**
//  * Login view component with enhanced design and separated concerns
//  * Following MVVM architecture - this is the View layer that uses a ViewModel
//  */
// function Login() {


//     const [animate, setAnimate] = useState(false);

//     // Using the auth ViewModel to handle business logic
//     const { login, loading, isAuthenticated } = useAuth();
//     const { showSuccess, showError } = useToast();
//     const navigate = useNavigate();
//     const location = useLocation();
//     const dispatch = useDispatch();

//     // Trigger animations after initial render
//     useEffect(() => {
//         setAnimate(true);
//     }, []);

//     // Get redirect path from location state or default to home

//     // const from = location.state?.from?.pathname || '/';

//     // If user becomes authenticated, navigate to the target page

//     // useEffect(() => {
//     //     if (isAuthenticated) {
//     //         navigate(from, { replace: true });
//     //     }
//     // }, [isAuthenticated, navigate, from]);

//     useEffect(() => {
//         if (isAuthenticated) {
//             navigate('/dashboard', { replace: true });
//         }
//     }, [isAuthenticated, navigate]);


//     const handleLogin = async (username, password, rememberMe = false) => {
//         try {
//             const result = await login(username, password);

//             if (result.success) {
//                 showSuccess('Login successful! Welcome back.', {
//                     title: 'Welcome',
//                     duration: 3000
//                 });
//                 // Navigation handled by the effect above
//                 return result;
//             } else {
//                 const errorMsg = result.error || 'Login failed. Please check your credentials.';
//                 showError(errorMsg, {
//                     title: 'Login Failed',
//                     duration: 6000
//                 });
//                 return result;
//             }
//         } catch (err) {
//             const errorMsg = err.message || 'An unexpected error occurred';
//             showError(errorMsg, {
//                 title: 'Login Error',
//                 duration: 6000
//             });
//             return { success: false, error: errorMsg };
//         }
//     };

//     return (LoginForm
//         < div className = "min-h-screen flex flex-col lg:flex-row" >
//             {/* Left Panel - Feature Showcase with more space */ }
//     {/* <div className="w-full lg:w-3/5 flex items-center justify-start pl-8 lg:pl-16"> */ }
//     <FeatureShowcase animate={animate} />
//     {/* </div> */ }

//     {/* Right Panel - Login Form with better alignment */ }

//     {/* <div className="w-full lg:w-2/5 flex items-center justify-center px-4 lg:px-8 relative z-10"> */ }

//     <div className="w-full lg:w-69p flex items-center justify-center px-4 lg:px-8 relative z-10">

//         <div className="w-full max-w-md">
//             <LoginForm
//                 onSubmit={handleLogin}
//                 loading={loading}
//                 animate={animate}
//             />
//         </div>
//     </div>
//         </div >
//     );
// }

// export default Login;






// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FeatureShowcase } from '../../features/auth/components/FeatureShowcase.jsx'
// import LoginForm  from '../../features/auth/components/LoginForm.jsx';
// import { useToast } from '../../shared/hooks/useToast.js';

// const Login = () => {
//     const [animate, setAnimate] = useState(false);
//     const [loading, setLoading] = useState(false);

//     const navigate = useNavigate();
//     const { showSuccess, showError } = useToast();

//     useEffect(() => {
//         setAnimate(true);
//     }, []);

//     const handleLogin = (username, password) => {
//         setLoading(true);

//         // simulate backend delay
//         setTimeout(() => {
//             if (username === 'admin' && password === '12345678') {
//                 showSuccess('Login successful', {
//                     title: 'Welcome',
//                 });

//                 navigate('/dashboard', { replace: true });
//             } else {
//                 showError('Invalid username or password', {
//                     title: 'Login Failed',
//                 });
//             }

//             setLoading(false);
//         }, 800);
//     };

//     return (
//         <div className="min-h-screen flex flex-col lg:flex-row">
//             <FeatureShowcase animate={animate} />

//             <div className="w-full lg:w-69p flex items-center justify-center px-4">
//                 <div className="w-full max-w-md">
//                     <LoginForm
//                         onSubmit={handleLogin}
//                         loading={loading}
//                         animate={animate}
//                     />
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Login;



import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { FeatureShowcase } from '../../features/auth/components/FeatureShowcase.jsx';
import LoginForm from '../../features/auth/components/LoginForm.jsx';
import { useToast } from '../../shared/hooks/useToast.js';

import { setCredentials } from '../../core/store/slices/authSlice.js';

/**
 * Login view component
 * Manual credentials → Redux auth (NO API)
 */
function Login() {
    const [animate, setAnimate] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { showSuccess, showError } = useToast();

    // Trigger animation once
    useEffect(() => {
        setAnimate(true);
    }, []);

    // ✅ LOGIN HANDLER (MATCHES authSlice EXACTLY)
    const handleLogin = (username, password) => {
        setLoading(true);

        setTimeout(() => {
            if (username === 'admin@gmail.com' && password === '12345678') {

                // 🔐 DISPATCH AUTH STATE (THIS IS THE KEY FIX)
                dispatch(
                    setCredentials({
                        user: {
                            id: 1,
                            email: username,
                            fullName: 'Admin User',
                            userRoles: [
                                {
                                    isActive: true,
                                    role: {
                                        id: 1,
                                        name: 'ADMIN',
                                        displayName: 'Administrator',
                                        description: 'System Administrator',
                                        level: 1,
                                        isSystem: true
                                    }
                                }
                            ]
                        },
                        token: 'manual-token',
                        refreshToken: null,
                        loginTime: Date.now(),
                        sessionId: 1
                    })
                );

                showSuccess('Login successful! Welcome back.', {
                    title: 'Welcome',
                    duration: 3000,
                });

                navigate('/dashboard', { replace: true });

            } else {
                showError('Invalid email or password', {
                    title: 'Login Failed',
                    duration: 5000,
                });
            }

            setLoading(false);
        }, 600);
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row">
            {/* Left Panel */}
            <FeatureShowcase animate={animate} />

            {/* Right Panel */}
            <div className="w-full lg:w-69p flex items-center justify-center px-4 lg:px-8 relative z-10">
                <div className="w-full max-w-md">
                    <LoginForm
                        onSubmit={handleLogin}
                        loading={loading}
                        animate={animate}
                    />
                </div>
            </div>
        </div>
    );
}

export default Login;
