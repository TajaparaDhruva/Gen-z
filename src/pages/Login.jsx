import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaEye, FaEyeSlash, FaArrowRight } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem("genz_users") || "[]");
    
    // Find user
    const user = users.find(u => u.username === formData.username && u.password === formData.password);
    
    if (user) {
      localStorage.setItem("genz_active_user", JSON.stringify(user));
      // Set session authentication for "always open login first" requirement
      sessionStorage.setItem("genz_authenticated", "true");
      alert(`Welcome back, ${user.username}!`);
      navigate("/");
    } else {
      alert("Invalid username or password.");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]"></div>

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
            <h1 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight">Welcome Back</h1>
            <p className="text-slate-500 font-medium">Please enter your details to sign in.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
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
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  placeholder="Enter your username"
                />
              </div>
            </div>

            <div className="relative group">
              <div className="flex justify-between items-center mb-2 ml-1">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Password</label>
                <Link to="/forgot-password" size="sm" className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors uppercase tracking-wider">
                  Forgot?
                </Link>
              </div>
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
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-12 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  placeholder="••••••••"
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
              className="w-full bg-slate-900 text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-slate-900/20"
            >
              Sign In
              <FaArrowRight size={14} />
            </button>
          </form>

          <div className="mt-8">
            <div className="relative flex items-center justify-center mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <span className="relative px-4 bg-white text-slate-400 text-xs font-bold uppercase tracking-widest leading-none">Or continue with</span>
            </div>

            <button
              type="button"
              className="w-full bg-white border border-slate-200 rounded-2xl py-4 flex items-center justify-center gap-3 font-bold text-slate-700 hover:bg-slate-50 transition-all hover:border-slate-300"
            >
              <FcGoogle size={20} />
              Google
            </button>
          </div>

          <p className="text-center mt-10 text-slate-500 font-medium">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-600 font-bold hover:underline transition-all">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
