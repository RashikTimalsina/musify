import React from 'react'
import { useState } from 'react';
import toast from 'react-hot-toast';
import assets from '../assets/assets'
import { useAuth } from '../context/AuthContext';


const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const Register = ({ onSwitchToLogin }) => {

    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [confirmPassword,setConfirmPassword] = useState('');
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState('');
    const { register } = useAuth();


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if(!email || !password || !confirmPassword) {
            setError('Please fill in all fields');
            toast.error('Please fill in all fields');
            return;
        }

        if(!EMAIL_REGEX.test(email)) {
            setError('Please enter a valid email address');
            toast.error('Please enter a valid email address');
            return;
        }

        if(password.length < 6) {
            setError('Password must be at least 6 characters');
            toast.error('Password must be at least 6 characters');
            return;
        }

        if(password !== confirmPassword) {
            setError('Passwords do not match');
            toast.error("Passwords do not match");
            return;
        }

        setLoading(true);

        try{
           const response=await register(email,password);
           if(response.success){
            toast.success(response.message);
            onSwitchToLogin();
           } else {
            setError(response.message);
            toast.error(response.message);
           }

        }catch(error){
            setError(error.message);
            toast.error(error.message);
        }
        finally{
            setLoading(false);
        }

    }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-black to-green-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full space-y-8">
            {/* Header */}
            <div className="text-center">
                <div className="flex items-center justify-center mb-6">
                   <div className="flex items-center justify-center mb-6">
                       <img src={assets.logo} alt="Musify Logo" className="h-12 w-12" />
                        <h1 className="ml-3 text-3xl font-bold text-white">Musify</h1>
                   </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                    Join Musify
                </h2>
                <p className="text-gray-300">
                    Create an account to start listening
                </p>
            </div>

            {/* Registration Form */}
            <div className="bg-gray-900/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
                <form className="space-y-6" onSubmit={handleSubmit}>
                    {/* Email field */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-200">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            autoComplete='email'
                            className=" mt-1 block w-full px-3 py-3 bg-gray-800 border border-gray-600 text-white rounded-lg shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required 
                        />
                    </div>

                    {/* Password field */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-200">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            autoComplete='current-password'
                            className=" mt-1 block w-full px-3 py-3 bg-gray-800 border border-gray-600 text-white rounded-lg shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                        />
                    </div>

                    {/* Confirm Password field */}
                    <div>
                        <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-200">
                            Confirm Password
                        </label>
                        <input
                            type="password" 
                            id="confirm-password"
                            autoComplete='new-password'
                            className=" mt-1 block w-full px-3 py-3 bg-gray-800 border border-gray-600 text-white rounded-lg shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required 
                        />
                    </div>
                    {/* Register Button */}
                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                            {loading ? "Creating account..." : "Continue"}
                        </button>
                    </div>

                    {/* Switch to Login */}
                    <div className="text-center">
                        <p className="text-gray-400">
                            Already have an account?{' '}
                            <button
                                type="button"
                                onClick={onSwitchToLogin}
                                className="text-green-500 hover:text-green-700"
                            >
                                Log in
                            </button>
                        </p>
                    </div>

                    {/* Terms and Privacy */}
                    <div className="text-center">
                        <p className="text-xs text-gray-500">
                            By registering, you agree to our{' '}
                            <a href="/terms" className="text-green-600 hover:text-green-400">
                                Terms of Service
                            </a>
                            {' '}and{' '}
                            <a href="/privacy" className="text-green-600 hover:text-green-400">
                                Privacy Policy
                            </a>
                        </p>
                    </div>

                </form>
            </div>

        </div>
    </div>
  )
}

export default Register