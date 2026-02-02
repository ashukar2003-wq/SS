// import { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Button, Input } from '../../../shared/components/ui/index.js';
// import { useToast } from '../../../shared/hooks/useToast.js';
// import { FaEye, FaEyeSlash } from "react-icons/fa";

// export const LoginForm = ({
//   onSubmit,
//   loading = false,
//   error = '',
//   animate = false
// }) => {
//   const [formData, setFormData] = useState({
//     username: '',
//     password: '',
//     rememberMe: false
//   });

//   const [validationErrors, setValidationErrors] = useState({});
//   const { showError } = useToast();
//   const [showPassword, setShowPassword] = useState(false);

//   /* ===================== DEMO LOGIN ===================== */
//   const fillDemoCredentials = () => {
//     setFormData({
//       username: 'admin@gmail.com',
//       password: '12345678',
//       rememberMe: false
//     });
//     setValidationErrors({});
//   };

//   /* ===================== ERROR HANDLING ===================== */
//   useEffect(() => {
//     if (error) {
//       showError(error, {
//         title: 'Login Failed',
//         duration: 6000
//       });
//     }
//   }, [error, showError]);

//   /* ===================== INPUT HANDLER ===================== */
//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));

//     if (validationErrors[name]) {
//       setValidationErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }
//   };

//   /* ===================== VALIDATION ===================== */
//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.username) {
//       newErrors.username = 'Username is required';
//     } else if (formData.username.length < 3) {
//       newErrors.username = 'Username must be at least 3 characters';
//     }

//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     } else if (formData.password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }

//     setValidationErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   /* ===================== SUBMIT ===================== */
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     await onSubmit(
//       formData.username,
//       formData.password,
//       formData.rememberMe
//     );
//   };

//   return (
//     <div
//       className={`w-full space-y-3 ${
//         animate ? 'animate-fadeInUp' : ''
//       } bg-gradient-to-br from-white to-gray-100 shadow-xl rounded-xl p-4`}
//     >
//       {/* ===================== HEADER ===================== */}
//       <div className="text-center">
//         <div className="mb-3">
//           <div className="w-16 h-16 bg-gradient-to-br from-green-600 via-emerald-700 to-teal-800 rounded-xl flex items-center justify-center mx-auto shadow-xl">
//             <svg
//               className="w-8 h-8 text-white"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
//               />
//             </svg>
//           </div>
//         </div>

//         <h1 className="text-2xl font-bold text-gray-900">
//           StatusGear ERP
//         </h1>
//         <p className="text-sm text-gray-600">
//           Sign in to access your workspace
//         </p>
//       </div>

//       {/* ===================== DEMO LOGIN ===================== */}
//       <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
//         <div className="flex items-center justify-between">
//           <span className="text-xs text-yellow-800 font-medium">
//             Try Demo Access
//           </span>
//           <button
//             type="button"
//             onClick={fillDemoCredentials}
//             className="bg-yellow-600 text-white px-2 py-1 rounded text-xs hover:bg-yellow-700"
//           >
//             Fill Demo
//           </button>
//         </div>
//       </div>

//       {/* ===================== FORM ===================== */}
//       <form onSubmit={handleSubmit} className="space-y-3">
//         <Input
//           id="username"
//           name="username"
//           type="text"
//           label="Email"
//           placeholder="Enter your username"
//           value={formData.username}
//           onChange={handleInputChange}
//         //   error={validationErrors.username}
//           disabled={loading}
//           required
//         />

//         <div className="relative">
//           <Input
//             id="password"
//             name="password"
//             type={showPassword ? 'text' : 'password'}
//             label="Password"
//             placeholder="Enter your password"
//             value={formData.password}
//             onChange={handleInputChange}
//             // error={validationErrors.password}
//             disabled={loading}
//             required
//           />

//           <button
//             type="button"
//             tabIndex={-1}
//             onClick={() => setShowPassword(p => !p)}
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
//           >
//             {showPassword ? <FaEyeSlash /> : <FaEye />}
//           </button>
//         </div>

//         <div className="flex items-center justify-between">
//           <label className="flex items-center text-sm">
//             <input
//               type="checkbox"
//               name="rememberMe"
//               checked={formData.rememberMe}
//               onChange={handleInputChange}
//               className="mr-2"
//             />
//             Remember me
//           </label>

//           <Link
//             to="/forgot-password"
//             className="text-sm text-blue-600 hover:underline"
//           >
//             Forgot password?
//           </Link>
//         </div>

//         <Button
//           type="submit"
//           fullWidth
//           isLoading={loading}
//           disabled={loading}
//         >
//           {loading ? 'Signing in...' : 'Sign in'}
//         </Button>
//       </form>
//     </div>
//   );
// };

// export default LoginForm;





// import { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Button, Input } from '../../../shared/components/ui/index.js';
// import { useToast } from '../../../shared/hooks/useToast.js';
// import { FaEye, FaEyeSlash } from 'react-icons/fa';

// const LoginForm = ({ onSubmit, loading = false, animate = false }) => {
//     const [formData, setFormData] = useState({
//         username: '',
//         password: '',
//     });

//     const { showError } = useToast();
//     const [showPassword, setShowPassword] = useState(false);

//     /* ===== DEMO FILL ===== */
//     const fillDemoCredentials = () => {
//         setFormData({
//             username: 'admin@gmail.com',
//             password: '12345678',
//         });
//     };

//     /* ===== INPUT CHANGE ===== */
//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData((prev) => ({ ...prev, [name]: value }));
//     };

//     /* ===== SUBMIT ===== */
//     const handleSubmit = (e) => {
//         e.preventDefault();

//         if (!formData.username || !formData.password) {
//             showError('Username and password are required', {
//                 title: 'Validation Error',
//             });
//             return;
//         }

//         onSubmit(formData.username, formData.password);
//     };

//     return (
//         <div
//             className={`w-full space-y-4 ${animate ? 'animate-fadeInUp' : ''
//                 } bg-white shadow-xl rounded-xl p-6`}
//         >
//             {/* HEADER */}
//             <div className="text-center">
//                 <h1 className="text-2xl font-bold text-gray-900">StatusGear ERP</h1>
//                 <p className="text-sm text-gray-600">Sign in to your account</p>
//             </div>

//             {/* DEMO */}
//             <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex justify-between items-center">
//                 <span className="text-xs text-yellow-800">Demo Login</span>
//                 <button
//                     type="button"
//                     onClick={fillDemoCredentials}
//                     className="text-xs bg-yellow-600 text-white px-2 py-1 rounded"
//                 >
//                     Fill Demo
//                 </button>
//             </div>

//             {/* FORM */}
//             <form onSubmit={handleSubmit} className="space-y-4">
//                 <Input
//                     label="Username"
//                     name="username"
//                     placeholder="admin"
//                     value={formData.username}
//                     onChange={handleChange}
//                     disabled={loading}
//                 />

//                 <div className="relative">
//                     <Input
//                         label="Password"
//                         name="password"
//                         type={showPassword ? 'text' : 'password'}
//                         placeholder="12345678"
//                         value={formData.password}
//                         onChange={handleChange}
//                         disabled={loading}
//                     />

//                     <button
//                         type="button"
//                         onClick={() => setShowPassword((p) => !p)}
//                         className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
//                     >
//                         {showPassword ? <FaEyeSlash /> : <FaEye />}
//                     </button>
//                 </div>

//                 <Button type="submit" fullWidth isLoading={loading}>
//                     {loading ? 'Signing in...' : 'Sign in'}
//                 </Button>

//                 <Link
//                     to="/forgot-password"
//                     className="block text-center text-sm text-blue-600 hover:underline"
//                 >
//                     Forgot password?
//                 </Link>
//             </form>
//         </div>
//     );
// };

// export default LoginForm;



import {  useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Input } from '../../../shared/components/ui/index.js';
import { useToast } from '../../../shared/hooks/useToast.js';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const LoginForm = ({ onSubmit, loading = false, animate = false }) => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        rememberMe: false,
    });

    const { showError } = useToast();
    const [showPassword, setShowPassword] = useState(false);
    const [validationErrors, setValidationErrors] = useState({});

    /* ===================== DEMO LOGIN ===================== */
    const fillDemoCredentials = () => {
        setFormData({
            username: 'admin@gmail.com',
            password: '12345678',
            rememberMe: false,
        });
        setValidationErrors({});
    };

    /* ===================== INPUT HANDLER ===================== */
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));

        if (validationErrors[name]) {
            setValidationErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    /* ===================== VALIDATION ===================== */
    const validateForm = () => {
        const errors = {};

        if (!formData.username) {
            errors.username = 'Email is required';
        } else if (formData.username.length < 3) {
            errors.username = 'Email must be at least 3 characters';
        }

        if (!formData.password) {
            errors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            errors.password = 'Password must be at least 6 characters';
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    /* ===================== SUBMIT ===================== */
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        onSubmit(formData.username, formData.password, formData.rememberMe);
    };

    return (
        <div
            className={`w-full space-y-4 ${animate ? 'animate-fadeInUp' : ''
                } bg-white shadow-xl rounded-xl p-6`}
        >
            {/* HEADER */}
            <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900">StatusGear ERP</h1>
                <p className="text-sm text-gray-600">Sign in to your account</p>
            </div>

            {/* DEMO LOGIN */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex justify-between items-center">
                <span className="text-xs text-yellow-800 font-medium">Try Demo Access</span>
                <button
                    type="button"
                    onClick={fillDemoCredentials}
                    className="text-xs bg-yellow-600 text-white px-2 py-1 rounded"
                >
                    Fill Demo
                </button>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Email"
                    name="username"
                    placeholder="admin@gmail.com"
                    value={formData.username}
                    onChange={handleChange}
                    disabled={loading}
                    error={validationErrors.username}
                />

                <div className="relative">
                    <Input
                        label="Password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="12345678"
                        value={formData.password}
                        onChange={handleChange}
                        disabled={loading}
                        error={validationErrors.password}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>

                {/* REMEMBER ME */}
                <div className="flex items-center justify-between">
                    <label className="flex items-center text-sm">
                        <input
                            type="checkbox"
                            name="rememberMe"
                            checked={formData.rememberMe}
                            onChange={handleChange}
                            className="mr-2"
                        />
                        Remember me
                    </label>

                    <Link
                        to="/forgot-password"
                        className="text-sm text-blue-600 hover:underline"
                    >
                        Forgot password?
                    </Link>
                </div>

                <Button type="submit" fullWidth isLoading={loading} disabled={loading}>
                    {loading ? 'Signing in...' : 'Sign in'}
                </Button>
            </form>
        </div>
    );
};

export default LoginForm;
