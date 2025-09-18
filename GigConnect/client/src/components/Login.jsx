import { Link } from "react-router-dom";
import React, { useState } from 'react';
import gigconnectlogo from "../assets/gigconnectlogo.svg";

export default function Login() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.email.trim()) newErrors.email = "Email is required";
        else if (!formData.email.includes("@")) newErrors.email = "Invalid email address";

        if (!formData.password) newErrors.password = "Password is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            alert("Logged in successfully!");
        }
    };

    return (
        <div className="relative bg-gray-50 min-h-screen flex items-center justify-center p-4">
            {/* Login Form */}
            <div className="w-full max-w-md">
               
                <form onSubmit={handleSubmit} className="bg-white p-8 sm:p-10 rounded-2xl shadow-2xl relative">
                    {/* Logo */}
                    <div className="flex justify-center mb-6">
                        <img
                            src={gigconnectlogo}
                            alt="GigConnect Logo"
                            className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
                        />
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-extrabold text-center text-gray-800 mb-1">Let’s get started!</h1>
                    <p className="text-gray-500 text-center mb-6 text-sm">Sign in to your GigConnect account</p>

                    {/* Email */}
                    <div className="mb-4">
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div className="mb-2 relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                        />
                        <span
                            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 select-none"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "👁️" : "👁️‍🗨️"}
                        </span>
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                    </div>

                    {/* Forgot Password */}
                    <div className="text-right mb-4">
                        <a href="#" className="text-sm text-blue-500 hover:underline">Forgot password?</a>
                    </div>

                    {/* Sign In Button */}
                    <button type="submit" className="w-full bg-blue-500 text-white font-bold py-3 rounded-xl hover:bg-blue-600 transition-all shadow-md">
                        Sign In
                    </button>

                    {/* Divider */}
                    <div className="flex items-center my-6">
                        <div className="flex-grow h-px bg-gray-300" />
                        <span className="mx-3 text-gray-400 text-sm">OR CONTINUE WITH</span>
                        <div className="flex-grow h-px bg-gray-300" />
                    </div>

                    {/* Google Login */}
                    <button
                        type="button"
                        className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-xl hover:bg-gray-100 transition"
                    >
                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                        <span className="text-sm font-medium text-gray-700">Continue with Google</span>
                    </button>

                    {/* Footer Link */}
                    <p className="mt-6 text-sm text-center text-gray-600">
                        Don't have an account? <Link to="/signup" className="text-blue-500 hover:underline">Sign up for free</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
