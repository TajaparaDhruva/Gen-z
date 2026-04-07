import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaEnvelope, FaEye, FaEyeSlash, FaArrowRight } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ 
    username: "", 
    email: "", 
    password: "",
    confirmPassword: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem("genz_users") || "[]");
    
    // Check if user already exists
    if (users.find(u => u.username === formData.username || u.email === formData.email)) {
      alert("Username or Email already exists!");
      return;
    }

    // Save new user
    const newUser = {
      username: formData.username,
      email: formData.email,
      password: formData.password
    };
    
    users.push(newUser);
    localStorage.setItem("genz_users", JSON.stringify(users));
    
    alert("Signup successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/10 rounded-full blur-[120px]"></div>

      {/* Logo Header */}
      <div className="absolute top-0 left-0 w-full p-8 md:px-12 lg:px-24">
        <Link to="/" className="flex items-center gap-2 w-fit">
          <span className="text-2xl font-bold text-slate-900">Gen-Z</span>
          <div className="w-4 h-4 bg-amber-500 rounded-full"></div>
        </Link>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-md mx-auto bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 p-8 md:p-12 border border-slate-100/50 backdrop-blur-sm self-center">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight">Create Account</h1>
            <p className="text-slate-500 font-medium">Start your journey with Gen-Z today.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative group">
              <label className="text-sm font-bold text-slate-700 mb-2 block ml-1 uppercase tracking-wider">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaUser className="text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input
                  type="text"
                  name="username"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm"
                  placeholder="Choose a username"
                />
              </div>
            </div>

            <div className="relative group">
              <label className="text-sm font-bold text-slate-700 mb-2 block ml-1 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaEnvelope className="text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="relative group">
              <label className="text-sm font-bold text-slate-700 mb-2 block ml-1 uppercase tracking-wider">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaLock className="text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-12 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm"
                  placeholder="Create a password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-slate-900/20 mt-2"
            >
              Sign Up
              <FaArrowRight size={14} />
            </button>
          </form>

          <div className="mt-8 text-center text-slate-400 text-[10px] sm:text-xs leading-relaxed max-w-[280px] mx-auto px-4 uppercase font-bold tracking-widest">
            By signing up, you agree to our <span className="text-slate-600 cursor-pointer">Terms</span> and <span className="text-slate-600 cursor-pointer">Privacy Policy</span>.
          </div>

          <p className="text-center mt-10 text-slate-500 font-medium">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-bold hover:underline transition-all">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
