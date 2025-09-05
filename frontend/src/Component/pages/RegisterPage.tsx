import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

interface RegisterPayload {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<RegisterPayload>({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    if (!formData.agreeToTerms) {
      alert("You must agree to the terms.");
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/auth/register', formData);
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
      alert('Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left: Form */}
      <div className="md:w-1/2 w-full flex flex-col justify-center items-center px-8 py-12">
        {/* Logo */}
        <div className="mb-6 w-full max-w-md">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <span className="text-4xl">🎓</span>
            <span>Zidio</span>
          </h1>
        </div>

        <div className="w-full max-w-md mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Sign Up Details</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md">
          <input
            type="text"
            name="fullName"
            placeholder="Enter Full Name *"
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border-b border-gray-400 focus:outline-none focus:ring-0"
          />
          <input
            type="email"
            name="email"
            placeholder="Enter Email *"
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border-b border-gray-400 focus:outline-none focus:ring-0"
          />
          <input
            type="text"
            name="phone"
            placeholder="Enter Phone Number"
            onChange={handleChange}
            className="w-full px-4 py-2 border-b border-gray-400 focus:outline-none focus:ring-0"
          />
          <input
            type="password"
            name="password"
            placeholder="Enter Password *"
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border-b border-gray-400 focus:outline-none focus:ring-0"
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Enter Confirm Password *"
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border-b border-gray-400 focus:outline-none focus:ring-0"
          />

          <div className="flex items-center text-sm">
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              className="mr-2 text-purple-600"
            />
            <span>
              By signing up, you agree to{' '}
              <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and{' '}
              <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-md font-semibold hover:opacity-90 transition"
          >
            Register
          </button>

          <p className="text-sm text-center text-gray-600">
            You have already an account?{' '}
            <Link to="/" className="text-blue-600 hover:underline">Login</Link>
          </p>
        </form>
      </div>

      {/* Right: Welcome Image + Text */}
      <div className="md:w-1/2 hidden md:flex flex-col items-center justify-center bg-gradient-to-tr from-blue-50 to-white text-center px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Welcome to Excel Analytics Platform</h2>
        <img
          src="/img.webp"
          alt="Learning visual"
          className="w-1/3 mb-6 object-contain"
        />
       
      </div>
    </div>
  );
};

export default RegisterPage;
