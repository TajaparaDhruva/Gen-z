import React, { useState } from "react";
import Footer from "../components/Footer";
import { FaBookOpen, FaUsers, FaQuestionCircle, FaChevronDown, FaLightbulb, FaTools } from "react-icons/fa";
import SupportModals from "../components/SupportModals";

export default function Support() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  const faqs = [
    {
      question: "What services does Gen-Z provide?",
      answer: "We offer a full suite of digital solutions including UI/UX Design, Web Development, Brand Strategy, SEO, and Digital Marketing tailored for modern brands."
    },
    {
      question: "How can I start a project with you?",
      answer: "You can reach out via our Contact page. Our team will review your requirements and schedule a discovery call within 24 hours."
    },
    {
      question: "Do you offer post-launch support?",
      answer: "Yes, we provide continuous maintenance and support packages to ensure your digital products remain updated, secure, and performant."
    },
    {
      question: "What is your typical project timeline?",
      answer: "Timelines vary depending on project complexity. A standard web project usually takes 4-8 weeks from discovery to launch."
    }
  ];

  const resources = [
    {
      title: "Documentation",
      desc: "Comprehensive guides for our tools and frameworks.",
      icon: FaBookOpen,
      color: "bg-[#1d4ed8]" // Vibrant Blue
    },
    {
      title: "Community",
      desc: "Join our discord to connect with other creators.",
      icon: FaUsers,
      color: "bg-[#7c3aed]" // Vibrant Purple
    },
    {
      title: "Tutorials",
      desc: "Step-by-step videos to master our platform.",
      icon: FaLightbulb,
      color: "bg-[#ea580c]" // Vibrant Orange
    }
  ];

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Support Hero */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]"></div>
        <div className="container mx-auto px-6 md:px-24 lg:px-40 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">Support <span className="text-amber-500">Center</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Everything you need to succeed with Gen-Z. Explore our guides, 
            FAQ, and community resources.
          </p>
        </div>
      </section>

      {/* Resource Cards */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 md:px-24 lg:px-44">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {resources.map((res, i) => (
              <div 
                key={i} 
                className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100/50 hover:shadow-2xl transition-all group hover:-translate-y-3 cursor-pointer"
                onClick={() => setActiveModal(res.title)}
              >
                <div className={`w-16 h-16 ${res.color} text-white rounded-[1.25rem] flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform shadow-lg shadow-inherit/20`}>
                  <res.icon size={28} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight uppercase">{res.title}</h3>
                <p className="text-slate-500 text-base leading-relaxed font-medium">{res.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      <SupportModals 
        type={activeModal} 
        onClose={() => setActiveModal(null)} 
      />

      {/* FAQ & Troubleshooting */}
      <section className="py-24">
        <div className="container mx-auto px-6 md:px-24 lg:px-40">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            
            {/* FAQ Accordion */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <FaQuestionCircle className="text-amber-500" size={28} />
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-slate-200 rounded-2xl overflow-hidden transition-all">
                    <button 
                      onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                    >
                      <span className="font-bold text-slate-800">{faq.question}</span>
                      <FaChevronDown className={`text-slate-400 transition-transform duration-300 ${activeFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    <div className={`transition-all duration-300 ease-in-out ${activeFaq === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                      <div className="px-6 pb-5 text-slate-500 text-sm leading-relaxed border-t border-slate-100 pt-4">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Troubleshooting */}
            <div className="bg-slate-900 rounded-[3rem] p-10 md:p-14 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px]"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <FaTools className="text-amber-500" size={28} />
                  <h2 className="text-3xl font-bold tracking-tight">Troubleshooting</h2>
                </div>
                <div className="space-y-8">
                  <div className="group cursor-default">
                    <h4 className="text-amber-400 font-bold mb-2 group-hover:text-amber-300 transition-colors">Site Loading Slow?</h4>
                    <p className="text-slate-400 text-sm">Clear your browser cache or check your internet connection. Our systems are optimized for LTE/5G speeds.</p>
                  </div>
                  <div className="group cursor-default">
                    <h4 className="text-amber-400 font-bold mb-2 group-hover:text-amber-300 transition-colors">Form Submission Failed?</h4>
                    <p className="text-slate-400 text-sm">Ensure all required fields are filled and you have a stable connection. Try refreshing the page.</p>
                  </div>
                  <div className="group cursor-default">
                    <h4 className="text-amber-400 font-bold mb-2 group-hover:text-amber-300 transition-colors">Broken Links?</h4>
                    <p className="text-slate-400 text-sm">If you encounter a 404 error, please report it to our team so we can fix it immediately.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
