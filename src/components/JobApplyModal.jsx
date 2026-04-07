import React, { useState } from 'react';
import { HiXMark, HiCheckCircle, HiArrowUpTray, HiGlobeAlt, HiUser, HiEnvelope } from 'react-icons/hi2';

const JobApplyModal = ({ isOpen, onClose, jobTitle }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    portfolio: '',
    resume: null,
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden relative animate-in zoom-in-95 duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
        >
          <HiXMark size={24} />
        </button>

        {!isSubmitted ? (
          <div className="p-8 md:p-12">
            <header className="mb-8">
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-100 text-cyan-700 text-xs font-bold tracking-wider uppercase mb-3">
                Applying for
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-cyan-950 leading-tight">
                {jobTitle}
              </h2>
              <p className="text-gray-500 mt-2">
                Join our mission to build the future of digital experiences.
              </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <HiUser size={16} className="text-cyan-600" /> Full Name
                  </label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter Your Name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 outline-none transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <HiEnvelope size={16} className="text-cyan-600" /> Email Address
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter Your"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Portfolio */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <HiGlobeAlt size={16} className="text-cyan-600" /> Portfolio URL (Optional)
                </label>
                <input
                  type="url"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleChange}
                  placeholder="Enter Your Portfolio URL"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 outline-none transition-all"
                />
              </div>

              {/* Resume Upload */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <HiArrowUpTray size={16} className="text-cyan-600" /> Resume / CV
                </label>
                <div className="relative">
                  <input
                    required
                    type="file"
                    name="resume"
                    onChange={handleChange}
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    id="resume-upload"
                  />
                  <label 
                    htmlFor="resume-upload"
                    className="flex items-center justify-between w-full px-4 py-3 rounded-xl border-2 border-dashed border-gray-200 cursor-pointer hover:border-cyan-500 hover:bg-cyan-50/50 transition-all"
                  >
                    <span className="text-gray-400">
                      {formData.resume ? formData.resume.name : 'Choose a file... (PDF, DOC)'}
                    </span>
                    <span className="text-cyan-600 font-bold text-sm">Browse</span>
                  </label>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-cyan-950 text-white font-bold py-4 rounded-xl hover:bg-black hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-cyan-900/10 mt-4"
              >
                Submit Application
              </button>
            </form>
          </div>
        ) : (
          <div className="p-12 text-center animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <HiCheckCircle size={40} />
            </div>
            <h2 className="text-3xl font-bold text-cyan-950 mb-2">Application Sent!</h2>
            <p className="text-gray-500 mb-8 max-w-xs mx-auto">
              Thank you for your interest, {formData.name.split(' ')[0] || 'Applicant'}. We'll review your application and get back to you soon.
            </p>
            <button 
              onClick={onClose}
              className="px-8 py-3 bg-cyan-100 text-cyan-700 font-bold rounded-xl hover:bg-cyan-200 transition-colors"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobApplyModal;
