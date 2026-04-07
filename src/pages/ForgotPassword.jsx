import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Reset link sent to:", email);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-[10%] left-[10%] w-[30%] h-[30%] bg-blue-500/10 rounded-full blur-[100px]"></div>

      {/* Logo Header */}
      <div className="absolute top-0 left-0 w-full p-8 md:px-12 lg:px-24">
        <Link to="/" className="flex items-center gap-2 w-fit">
          <span className="text-2xl font-bold text-slate-900">Gen-Z</span>
          <div className="w-4 h-4 bg-amber-500 rounded-full"></div>
        </Link>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-md mx-auto bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 p-8 md:p-12 border border-slate-100/50 backdrop-blur-sm">
          {!submitted ? (
            <>
              <div className="text-center mb-10">
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaEnvelope className="text-blue-500" size={32} />
                </div>
                <h1 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight">Reset Password</h1>
                <p className="text-slate-500 font-medium">Enter your email and we'll send a link.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative group">
                  <label className="text-sm font-bold text-slate-700 mb-2 block ml-1 uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaEnvelope className="text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-slate-900/20"
                >
                  Send Reset Link
                  <FaArrowRight size={14} />
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaEnvelope className="text-green-500" size={32} />
              </div>
              <h1 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight">Check Email</h1>
              <p className="text-slate-500 font-medium mb-8">We've sent a password reset link to <span className="text-slate-900 font-bold">{email}</span></p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-blue-600 font-bold hover:underline flex items-center justify-center gap-2 mx-auto uppercase tracking-wider text-sm"
              >
                Try an alternative email
              </button>
            </div>
          )}

          <div className="mt-10 pt-8 border-t border-slate-100 flex justify-center">
            <Link to="/login" className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-900 transition-colors uppercase tracking-wider text-xs">
              <FaArrowLeft size={10} />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
