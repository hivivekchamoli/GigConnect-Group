import React from 'react'
import gigconnectlogo from "../assets/gigconnectlogo.svg";
import { useState } from 'react';
import { Link } from "react-router-dom";

export default function Signup() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: '',
        agree: false,
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.firstName.trim()) newErrors.firstName = "First Name is required";
        if (!formData.lastName.trim()) newErrors.lastName = "Last Name is required";

        if (!formData.email.trim()) newErrors.email = "Email is required";
        else if (!formData.email.includes("@")) newErrors.email = "Email must include @";

        const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/;
        if (!formData.password) newErrors.password = "Password is required";
        else if (!passwordRegex.test(formData.password)) newErrors.password = "Password must be at least 8 characters, include 1 uppercase and 1 special character";

        if (!formData.confirmPassword) newErrors.confirmPassword = "Confirm Password is required";
        else if (formData.confirmPassword !== formData.password) newErrors.confirmPassword = "Passwords do not match";

        if (!formData.role) newErrors.role = "Please select a role";
        if (!formData.agree) newErrors.agree = "You must agree to Terms and Privacy Policy";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            alert("Account Created Successfully!");
        }
    };

    return (
        <div className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 min-h-screen p-4 flex flex-col items-center">

            {/* Back to Home link outside gradient container but aligned with form */}
            <div className="w-full max-w-md mb-2">
                <Link to="/" className="flex items-center text-sm text-gray-500 hover:text-blue-600 transition-colors">
                    <span className="mr-1 text-lg">←</span> Back to Home
                </Link>

            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 sm:p-10 rounded-2xl shadow-2xl w-full max-w-md relative">

                {/* Logo */}
                <div className="flex justify-center mb-2 mt-2">
                    <img src={gigconnectlogo} alt="GigConnect Logo" className="w-32 h-32 sm:w-40 sm:h-40 object-contain" />
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-800">Join GigConnect</h1>
                <p className="text-gray-500 text-center mb-6 sm:mb-8">Create your account and start connecting</p>

                {/* Role selection */}
                <h2 className="mt-3 mb-3 font-bold text-gray-700 text-left">I want to:</h2>
                <div className="space-y-3 mb-6">
                    <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${formData.role === 'freelancer' ? 'border-blue-500 bg-white' : 'bg-gray-50 hover:border-blue-500 hover:bg-white'}`}>
                        <input type="radio" name="role" value="freelancer" onChange={handleChange} className="mr-3 w-5 h-5 accent-blue-500" />
                        <div>
                            <p className="font-semibold text-gray-800">Work as a Freelancer</p>
                            <p className="text-sm text-gray-500">Find projects and earn money</p>
                        </div>
                    </label>

                    <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${formData.role === 'hirer' ? 'border-blue-500 bg-white' : 'bg-gray-50 hover:border-blue-500 hover:bg-white'}`}>
                        <input type="radio" name="role" value="hirer" onChange={handleChange} className="mr-3 w-5 h-5 accent-blue-500" />
                        <div>
                            <p className="font-semibold text-gray-800">Hire Freelancers</p>
                            <p className="text-sm text-gray-500">Post projects and hire talent</p>
                        </div>
                    </label>
                    {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role}</p>}
                </div>

                {/* Form inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                        <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
                        {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                        <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
                        {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                    </div>
                </div>

                <div className="mb-4">
                    <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition" />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* Password with toggle */}
                <div className="mb-4 relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                    />
                    <span
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer select-none text-gray-500"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? "👁️" : "👁️‍🗨️"}
                    </span>
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                </div>

                {/* Confirm Password with toggle */}
                <div className="mb-4 relative">
                    <input
                        type={showConfirm ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                    />
                    <span
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer select-none text-gray-500"
                        onClick={() => setShowConfirm(!showConfirm)}
                    >
                        {showConfirm ? "👁️" : "👁️‍🗨️"}
                    </span>
                    {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                </div>

                {/* Terms */}
                <label className="flex items-center mb-6 text-sm text-gray-600">
                    <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange} className="mr-2 w-4 h-4 accent-blue-500" />
                    I agree to the <a href="#" className="text-blue-500 ml-1 mr-1 hover:underline">Terms</a> and <a href="#" className="text-blue-500 ml-1 hover:underline">Privacy Policy</a>
                </label>
                {errors.agree && <p className="text-red-500 text-xs mb-4">{errors.agree}</p>}

                {/* Submit */}
                <button type="submit" className="w-full bg-blue-500 text-white font-bold py-3 rounded-xl hover:bg-blue-600 transition-all shadow-md">
                    Create Account
                </button>
            </form>
        </div>
    );
}
