import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginUser } from '../../redux/authSlice';
import type { AppDispatch } from '../../redux/store';
import { useNavigate, Link } from 'react-router-dom';
import type { LoginPayload } from '../../types/auth';
import { FiMail, FiLock } from 'react-icons/fi';
import "../../App.css";

const LoginPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<LoginPayload>({
    email: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(loginUser(formData));
    if (loginUser.fulfilled.match(result)) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row ">
      {/* Left: Form */}
      <div className="md:w-1/2 w-full flex flex-col justify-center items-center px-8 py-12">
        {/* Logo */}
        <div className="mb-6 text-left w-full max-w-md">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <span className="text-4xl">🎓</span>
            <span>Zidio </span>
          </h1>
        </div>

        {/* Welcome */}
        <div className="text-left w-full max-w-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Welcome back. Please login to your account</h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md">
          <div className="relative">
            <FiMail className="absolute top-3.5 left-3 text-gray-400" />
            <input
              name="email"
              type="email"
              placeholder="Enter Email"
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="relative">
            <FiLock className="absolute top-3.5 left-3 text-gray-400" />
            <input
              name="password"
              type="password"
              placeholder="Enter Password"
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Remember me and forgot password */}
          <div className="flex items-center justify-between text-sm text-gray-600">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2 text-purple-600 focus:ring-purple-500" />
              Remember Me
            </label>
            <a href="#" className="text-blue-500 hover:underline">Forgot Password ?</a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-2 rounded-md font-semibold hover:opacity-90 transition"
          >
            Login
          </button>

          {/* Register link */}
          <p className="text-sm text-center text-gray-600">
            Don’t have an account?{' '}
            <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
          </p>
        </form>
      </div>

      {/* Right: Image and Text */}
      <div className="md:w-1/2 hidden md:flex flex-col items-center justify-center bg-gradient-to-tr from-blue-50 to-white text-center px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Welcome to Excel Analytics Platform</h2>
        <img
          src="/img.webp"
          alt="Learning illustration"
          className="w-1/3 mb-6 object-contain"
        />
       
      </div>
    </div>
  );
};

export default LoginPage;
