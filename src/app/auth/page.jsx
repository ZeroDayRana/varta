'use client';

import React, { useState } from 'react';
import { validateSignUp, validateSignIn } from '../../utils/validations/auth';
import { useRouter } from 'next/navigation';

const AuthPage = () => {
    const router = useRouter();

    // Mode state: 'login' or 'signup'
    const [mode, setMode] = useState('login');

    // Form field states
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [agreeTerms, setAgreeTerms] = useState(false);

    // Error states for each field
    const [errors, setErrors] = useState({});

    // Password visibility toggles
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showLoginPassword, setShowLoginPassword] = useState(false);

    // Success/Info message
    const [message, setMessage] = useState(null);

    // Reset all form fields and errors when mode changes
    const resetForm = () => {
        setFullName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setRememberMe(false);
        setAgreeTerms(false);
        setErrors({});
        setMessage(null);
        setShowPassword(false);
        setShowConfirmPassword(false);
        setShowLoginPassword(false);
    };

    const switchMode = (newMode) => {
        if (newMode !== mode) {
            setMode(newMode);
            resetForm();
        }
    };

    const handleSignUp = async () => {
        try {
            const response = await fetch("/api/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: fullName,
                    email,
                    password
                })
            })
            const data = await response.json();

            if (!response.ok) {
                setMessage({ type: 'error', text: data.message || 'Signup failed' });
                return;
            }

            setMessage({ type: 'success', text: data.message || 'Signup successful' });
        }
        catch (err) {
            console.error("Signup error:", err);
            setMessage({ type: 'error', text: 'Signup failed. Please try again.' });
        }
    }

    const handleSignIn = async () => {
        try {
            const response = await fetch("/api/auth/signin");

            const data = await response.json();

            if (!response.ok) {
                setMessage({ type: "error", text: data.message || "Invalid credentials" });
                return;
            }

            setMessage({ type: "success", text: data.message || "Signed in successfully!" });

        } catch (err) {
            console.error("SignIn error:", err);
            setMessage({ type: "error", text: "Network error. Please try again." });
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);

        if (mode === 'signup') {
            const { isValid, errors: validationErrors } = validateSignUp({ fullName, email, password, confirmPassword, agreeTerms });
            if (isValid) {
                await handleSignUp();
                setTimeout(() => {
                    router.push('/'); // Simulate redirect to home after signup
                }, 1500);
                // You would typically call an API here
                console.log('Sign Up Data:', { fullName, email, password, rememberMe, agreeTerms });
            }
            else {
                setErrors(validationErrors);
            }

        } else {
            const { isValid, errors: validationErrors } = validateSignIn({ email, password });
            if (isValid) {
                await handleSignIn();
                // Simulate redirect or dashboard navigation
                setTimeout(() => {
                    router.push('/'); // Simulate redirect to home after signin
                }, 1000);
            }
            else {
                setErrors(validationErrors);
            }
        }
    };

    // Eye icon component for password visibility
    const EyeIcon = ({ isVisible }) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
        >
            {isVisible ? (
                <>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </>
            ) : (
                <>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65" />
                </>
            )}
        </svg>
    );

    return (
        <div className="min-h-screen bg-linear-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                {/* Card */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-xl">
                    {/* Header with gradient */}
                    <div className="bg-linear-to-br from-indigo-600 to-purple-600 px-6 py-8 text-center">
                        <h1 className="text-3xl font-bold text-white tracking-tight">
                            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
                        </h1>
                        <p className="text-indigo-100 mt-2 text-sm">
                            {mode === 'login'
                                ? 'Sign in to access your account'
                                : 'Join us and start your journey'}
                        </p>
                    </div>

                    {/* Form Body */}
                    <div className="p-6 sm:p-8">
                        {/* Message Alert */}
                        {message && (
                            <div
                                className={`mb-6 p-3 rounded-lg text-sm ${message.type === 'success'
                                    ? 'bg-green-50 text-green-800 border border-green-200'
                                    : 'bg-red-50 text-red-800 border border-red-200'
                                    }`}
                            >
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Full Name - Only in Sign Up */}
                            {mode === 'signup' && (
                                <div>
                                    <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-1">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="fullName"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className={`w-full px-4 py-2.5 text-gray-700 rounded-xl border ${errors.fullName ? 'border-red-500' : 'border-gray-300'
                                            } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200`}
                                        placeholder="John Doe"
                                    />
                                    {errors.fullName && (
                                        <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>
                                    )}
                                </div>
                            )}

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={`w-full px-4 py-2.5 text-gray-700 rounded-xl border ${errors.email ? 'border-red-500' : 'border-gray-300'
                                        } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200`}
                                    placeholder="you@example.com"
                                />
                                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                            </div>

                            {/* Password - Shared but different visibility toggle per mode */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={mode === 'signup' ? (showPassword ? 'text' : 'password') : (showLoginPassword ? 'text' : 'password')}
                                        id="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className={`w-full px-4 py-2.5 text-gray-700 rounded-xl border ${errors.password ? 'border-red-500' : 'border-gray-300'
                                            } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 pr-10`}
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => mode === 'signup' ? setShowPassword(!showPassword) : setShowLoginPassword(!showLoginPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
                                    >
                                        <EyeIcon isVisible={mode === 'signup' ? showPassword : showLoginPassword} />
                                    </button>
                                </div>
                                {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
                            </div>

                            {/* Confirm Password - Only in Sign Up */}
                            {mode === 'signup' && (
                                <div>
                                    <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-1">
                                        Confirm Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            id="confirmPassword"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className={`w-full px-4 py-2.5 text-gray-700 rounded-xl border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                                                } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 pr-10`}
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
                                        >
                                            <EyeIcon isVisible={showConfirmPassword} />
                                        </button>
                                    </div>
                                    {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>}
                                </div>
                            )}

                            {/* Remember Me - Only in Sign In */}
                            {mode === 'login' && (
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                        />
                                        <span className="text-sm text-gray-600">Remember me</span>
                                    </label>
                                    <button
                                        type="button"
                                        className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition"
                                        onClick={() => alert('Password reset demo (would send email)')}
                                    >
                                        Forgot password?
                                    </button>
                                </div>
                            )}

                            {/* Terms Checkbox - Only in Sign Up */}
                            {mode === 'signup' && (
                                <div>
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={agreeTerms}
                                            onChange={(e) => setAgreeTerms(e.target.checked)}
                                            className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                        />
                                        <span className="text-sm text-gray-600">
                                            I agree to the{' '}
                                            <button
                                                type="button"
                                                className="text-indigo-600 hover:underline font-medium"
                                                onClick={() => alert('Terms & Conditions demo')}
                                            >
                                                Terms & Conditions
                                            </button>
                                        </span>
                                    </label>
                                    {errors.agreeTerms && <p className="mt-1 text-xs text-red-500">{errors.agreeTerms}</p>}
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-2.5 rounded-xl transition-all duration-200 transform hover:scale-[1.02] shadow-md hover:shadow-lg"
                            >
                                {mode === 'login' ? 'Sign In' : 'Create Account'}
                            </button>

                            {/* Toggle Mode Link */}
                            <div className="text-center mt-4">
                                {mode === 'login' ? (
                                    <p className="text-sm text-gray-600">
                                        Don't have an account?{' '}
                                        <button
                                            type="button"
                                            onClick={() => switchMode('signup')}
                                            className="text-indigo-600 hover:text-indigo-800 font-semibold transition"
                                        >
                                            Sign up
                                        </button>
                                    </p>
                                ) : (
                                    <p className="text-sm text-gray-600">
                                        Already have an account?{' '}
                                        <button
                                            type="button"
                                            onClick={() => switchMode('login')}
                                            className="text-indigo-600 hover:text-indigo-800 font-semibold transition"
                                        >
                                            Sign in
                                        </button>
                                    </p>
                                )}
                            </div>

                            {/* Divider with social login (demo only) */}
                            <div className="relative my-6">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-300"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">Or continue with</span>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => alert('Google sign-in demo')}
                                    className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-300 rounded-xl py-2 hover:bg-gray-50 transition"
                                >
                                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                                        <path
                                            fill="#4285F4"
                                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                        />
                                        <path
                                            fill="#34A853"
                                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                        />
                                        <path
                                            fill="#FBBC05"
                                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                        />
                                        <path
                                            fill="#EA4335"
                                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                        />
                                    </svg>
                                    <span className="text-sm font-medium text-gray-700">Google</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => alert('GitHub sign-in demo')}
                                    className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-300 rounded-xl py-2 hover:bg-gray-50 transition"
                                >
                                    <svg className="w-5 h-5" fill="#333" viewBox="0 0 24 24">
                                        <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.21.68-.48 0-.24-.01-1.04-.01-1.89-2.78.6-3.37-1.2-3.37-1.2-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48C19.13 20.17 22 16.42 22 12c0-5.52-4.48-10-10-10z" />
                                    </svg>
                                    <span className="text-sm font-medium text-gray-700">GitHub</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
                <p className="text-center text-xs text-gray-500 mt-6">
                    Demo credentials: any email + password (min 6 chars)
                </p>
            </div>
        </div>
    );
};

export default AuthPage; 