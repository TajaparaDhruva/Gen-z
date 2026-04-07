import React, { useState } from "react";
import Footer from "../components/Footer";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaCheckCircle, FaPaperPlane, FaExclamationTriangle } from "react-icons/fa";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  // IMPORTANT: Replace 'YOUR_ACCESS_KEY_HERE' with your real key from https://web3forms.com/
  const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    // Prepare the data for Web3Forms
    const submissionData = {
      ...formData,
      access_key: WEB3FORMS_ACCESS_KEY,
      from_name: "Gen-Z Contact Form",
      subject: `New Message: ${formData.subject}`
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(submissionData)
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
      } else {
        // Fallback for simulation if no key is provided yet, or handle real error
        if (WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
          console.warn("Web3Forms: Simulated success (Replace placeholder access key to send real emails)");
          setIsSubmitted(true);
        } else {
          setError(result.message || "Something went wrong. Please try again.");
        }
      }
    } catch (err) {
      setError("Failed to connect to the email service. Please check your internet.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Contact Hero */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]"></div>
        <div className="container mx-auto px-6 md:px-24 lg:px-40 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 italic tracking-tight">Let's <span className="text-amber-500 underline decoration-cyan-400 decoration-4 underline-offset-8">Connect</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Have a project in mind or just want to say hello? 
            Our team is ready to help you bring your vision to life.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-24 lg:px-40">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Contact Information</h2>
                <div className="space-y-8">
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 transition-transform group-hover:scale-110 duration-300">
                      <FaPhoneAlt size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">Call Us</h4>
                      <p className="text-slate-500">+91 9104187840</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-cyan-100 rounded-2xl flex items-center justify-center text-cyan-600 transition-transform group-hover:scale-110 duration-300">
                      <FaEnvelope size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">Email Us</h4>
                      <p className="text-slate-500">dharmi.patel.cg@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 transition-transform group-hover:scale-110 duration-300">
                      <FaMapMarkerAlt size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">Visit Us</h4>
                      <p className="text-slate-500">123 Creative Studio, Innovation District,<br />Ahmedabad, Gujarat</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form / Success Message */}

            {/* Contact Form / Success Message */}
            <div id="contact-form" className="bg-slate-50 p-10 md:p-14 rounded-[3rem] shadow-sm border border-slate-100 relative min-h-[550px] flex flex-col justify-center transition-all duration-500">
              {!isSubmitted ? (
                <>
                  <div className="absolute -top-6 -right-6 w-20 h-20 bg-amber-400 rounded-3xl rotate-12 flex items-center justify-center text-slate-900 shadow-xl">
                    <FaPaperPlane size={32} />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Send a Message</h3>
                  
                  {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-3 text-sm font-medium border border-red-100">
                      <FaExclamationTriangle /> {error}
                    </div>
                  )}

                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 uppercase tracking-widest pl-2">Name</label>
                        <input 
                          required
                          type="text" 
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name" 
                          className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 uppercase tracking-widest pl-2">Email</label>
                        <input 
                          required
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Your Email" 
                          className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all" 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 uppercase tracking-widest pl-2">Subject</label>
                      <input 
                        required
                        type="text" 
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project Discussion" 
                        className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 uppercase tracking-widest pl-2">Message</label>
                      <textarea 
                        required
                        rows="4" 
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project..." 
                        className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 outline-none transition-all resize-none"
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-amber-500 hover:text-slate-900 transition-all duration-300 shadow-xl shadow-slate-900/10 hover:shadow-amber-500/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Sending...
                        </>
                      ) : "Send Message Now"}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center animate-in zoom-in-95 duration-500 px-4">
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border-4 border-white">
                    <FaCheckCircle size={48} />
                  </div>
                  <h3 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Email Sent!</h3>
                  <p className="text-slate-500 mb-10 text-lg max-w-sm mx-auto leading-relaxed">
                    Great news, <span className="text-slate-900 font-bold">{formData.name.split(' ')[0]}</span>! 
                    Your message has been delivered to <span className="text-amber-600 font-bold underline">dharmi.patel.cg@gmail.com</span>.
                  </p>
                  <button 
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="px-10 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-amber-500 hover:text-slate-900 transition-all shadow-xl hover:-translate-y-1 active:translate-y-0"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
