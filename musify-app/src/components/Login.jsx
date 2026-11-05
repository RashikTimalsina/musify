import React from 'react'
import { useState } from 'react';
import toast from 'react-hot-toast';
import assets from "../assets/assets";
import { useAuth } from '../context/AuthContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const Login = ({ onSwitchToRegister }) => {
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
     const [loading,setLoading] = useState(false);
        const [error,setError] = useState('');
        const { login } = useAuth();

      const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if(!email || !password) {
            setError('Please fill in all fields');
            toast.error("Please fill in all fields");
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

        setLoading(true);

        try{
            const result = await login(email, password);
            if(!result.success) {
                setError(result.message);
                toast.error(result.message);
            }
        } catch (error) {
            setError('An error occurred during login');
            toast.error('An error occurred during login');
        } finally {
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
          <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-gray-300">Sign in to continue listening</p>
        </div>
        {/* Login Form */}
        <div className="bg-gray-900/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-200"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                autoComplete="email"
                className=" mt-1 block w-full px-3 py-3 bg-gray-800 border border-gray-600 text-white rounded-lg shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-200"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                autoComplete="current-password"
                className=" mt-1 block w-full px-3 py-3 bg-gray-800 border border-gray-600 text-white rounded-lg shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </div>

            {/* Switch to Register */}
            <div className="text-center">
              <p className="text-sm text-gray-300">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={onSwitchToRegister}
                  className="font-medium text-green-500 hover:text-green-400"
                >
                  Sign up
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login