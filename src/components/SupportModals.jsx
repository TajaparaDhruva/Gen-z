import React, { useState } from "react";
import { FaXmark, FaDiscord, FaTwitter, FaGithub, FaPlay, FaBook, FaCode, FaRocket, FaPause, FaVolumeHigh, FaExpand, FaRotateLeft, FaCircleCheck, FaTerminal, FaLayerGroup, FaCloudArrowUp, FaUsersGear } from "react-icons/fa6";

export default function SupportModals({ type, onClose }) {
  const [activeDocSection, setActiveDocSection] = useState("Getting Started");
  const [activeVideo, setActiveVideo] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [devSubmitted, setDevSubmitted] = useState(false);

  if (!type) return null;

  const handleSocialClick = (url) => {
    window.open(url, "_blank");
  };

  const renderDocumentation = () => {
    const docContent = {
      "Getting Started": {
        title: "Getting Started",
        desc: "Welcome to the Gen-Z platform. This guide will help you set up your first project and understand the core architecture of our frameworks.",
        code: "npm install @gen-z/core\nnpx gen-z init my-awesome-app",
        extra: "Once installed, run 'npm run dev' to start the local development server."
      },
      "Core Concepts": {
        title: "Core Concepts",
        desc: "Understand the fundamental building blocks of Gen-Z, including Atomic Design, Reactive State, and the Pulse Engine.",
        points: [
          "Atomic Design: Modular components for maximum reusability.",
          "Reactive State: Real-time data synchronization across all layers.",
          "Pulse Engine: High-performance rendering for modern browsers."
        ]
      },
      "API Reference": {
        title: "API Reference",
        desc: "Explore the full suite of Gen-Z APIs, hooks, and utility functions designed for elite developer productivity.",
        code: "import { usePulse, GZProvider } from '@gen-z/core';\n\nconst { data, sync } = usePulse('global-context');",
        extra: "Check our full Typedoc for detailed parameter definitions and return types."
      },
      "Advanced Guides": {
        title: "Advanced Guides",
        desc: "Take your Gen-Z knowledge further with deep dives into server-side rendering, custom plugin development, and low-level optimizations.",
        points: [
          "SSR & Hydration: Best practices for SEO-friendly applications.",
          "Plugin Architecture: Extending the core with your own logic.",
          "Performance Tuning: Profiling and optimizing for the edge."
        ]
      },
      "Deployment": {
        title: "Deployment",
        desc: "Ship your applications with confidence using our automated CI/CD pipelines and global CDN distribution.",
        code: "npm run build\ngenz deploy --env production",
        extra: "Integrates seamlessly with Vercel, Netlify, and AWS Lambda."
      }
    };

    const section = docContent[activeDocSection] || {};

    return (
      <div className="flex flex-col md:flex-row h-full">
        {/* Sidebar */}
        <div className="w-full md:w-80 bg-slate-50 p-8 border-r border-slate-200">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Documentation</h4>
          <ul className="space-y-2">
            {[
              { id: "Getting Started", icon: FaRocket },
              { id: "Core Concepts", icon: FaLayerGroup },
              { id: "API Reference", icon: FaCode },
              { id: "Advanced Guides", icon: FaBook },
              { id: "Deployment", icon: FaCloudArrowUp },
              { id: "Become a Developer", icon: FaUsersGear }
            ].map((item) => (
              <li 
                key={item.id}
                onClick={() => setActiveDocSection(item.id)}
                className={`px-4 py-4 rounded-2xl font-bold flex items-center gap-4 cursor-pointer transition-all ${
                  activeDocSection === item.id 
                  ? "bg-blue-600 text-white shadow-xl shadow-blue-600/30" 
                  : item.id === "Become a Developer"
                  ? "text-blue-600 bg-blue-50/50 hover:bg-blue-100 hover:text-blue-700"
                  : "text-slate-600 hover:bg-white hover:shadow-lg hover:shadow-slate-200/50 hover:text-slate-900"
                }`}
              >
                {item.icon && <item.icon size={16}/>} {item.id}
              </li>
            ))}
          </ul>
        </div>
        {/* Content */}
        <div className="flex-1 p-8 md:p-16 overflow-y-auto bg-white">
          <div className="max-w-3xl">
            {activeDocSection === "Become a Developer" ? (
              <div className="py-10 text-center animate-in fade-in slide-in-from-bottom-5 duration-700">
                <div className="w-24 h-24 bg-blue-600 text-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-blue-600/40">
                  <FaUsersGear size={40} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tighter leading-none">Become a Gen-Z Developer</h2>
                <p className="text-slate-500 mb-12 text-xl font-medium leading-relaxed">
                  Join our elite group of early-access developers. Get priority access to new APIs, direct line to core engineers, and limited edition Gen-Z merchandise.
                </p>
                {devSubmitted ? (
                  <div className="bg-green-500 text-white px-10 py-6 rounded-3xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-2xl shadow-green-500/20 animate-in zoom-in">
                    <FaCircleCheck size={20} /> Developer Beta Joined successfully!
                  </div>
                ) : (
                  <button 
                    onClick={() => setDevSubmitted(true)}
                    className="bg-blue-600 text-white px-12 py-7 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-blue-700 transition-all hover:scale-105 shadow-2xl shadow-blue-600/40 active:scale-95 flex items-center gap-3 mx-auto"
                  >
                    Join Developer Beta Now
                  </button>
                )}
              </div>
            ) : (
              <div className="animate-in fade-in duration-500">
                <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight leading-none">{section.title}</h2>
                <p className="text-slate-600 mb-10 text-xl leading-relaxed font-medium">
                  {section.desc}
                </p>
                
                {section.code && (
                  <div className="bg-slate-900 rounded-[2.5rem] p-8 mb-10 relative group shadow-2xl shadow-slate-900/30">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                      <span className="ml-4 text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 font-mono italic">Terminal</span>
                    </div>
                    <pre className="text-[#61afef] font-mono text-base leading-relaxed overflow-x-auto">
                      <code>{section.code}</code>
                    </pre>
                  </div>
                )}

                {section.points && (
                  <ul className="space-y-6 mb-10">
                    {section.points.map((pt, i) => (
                      <li key={i} className="flex gap-4 items-start bg-slate-50 p-7 rounded-[2.5rem] border border-slate-100 hover:border-blue-200 transition-all hover:-translate-y-1 group">
                        <div className="w-7 h-7 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <FaCircleCheck size={16} />
                        </div>
                        <span className="text-slate-700 font-bold text-lg leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.extra && (
                  <div className="p-8 bg-blue-50/50 border-l-8 border-blue-500 rounded-r-[2.5rem] text-blue-900 font-bold text-base shadow-sm">
                    <span className="text-2xl mr-2">🚀</span> {section.extra}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderCommunity = () => (
    <div className="p-10 md:p-24 text-center bg-gradient-to-b from-white to-slate-50 h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <div className="inline-block px-4 py-1.5 bg-purple-100 text-purple-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">Global Network</div>
        <h2 className="text-6xl font-black text-slate-900 mb-6 uppercase tracking-tighter leading-none">Join the Pulse</h2>
        <p className="text-slate-500 mb-20 text-xl font-medium leading-relaxed">Connect with 50,000+ creators and professional developers building the next generation of web apps.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { name: "Discord", icon: FaDiscord, color: "#5865F2", members: "42k Members", url: "https://discord.com" },
            { name: "Twitter", icon: FaTwitter, color: "#1DA1F2", members: "120k Followers", url: "https://twitter.com" },
            { name: "GitHub", icon: FaGithub, color: "#000000", members: "15k Stars", url: "https://github.com" }
          ].map((social) => (
            <div 
              key={social.name}
              onClick={() => handleSocialClick(social.url)}
              className="bg-white border border-slate-100 p-10 rounded-[3rem] shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-4 transition-all cursor-pointer group"
            >
              <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                <social.icon style={{ color: social.color }} size={44} />
              </div>
              <span className="block font-black text-slate-900 text-2xl uppercase tracking-tighter">{social.name}</span>
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-3 block">{social.members}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="relative group">
            {isSubmitted ? (
              <div className="bg-green-500 text-white px-12 py-7 rounded-[2rem] font-black uppercase tracking-widest text-xs flex items-center gap-3 animate-in zoom-in duration-300 shadow-2xl shadow-green-500/20">
                <FaCircleCheck size={20} /> Request Received!
              </div>
            ) : (
              <button 
                onClick={() => setIsSubmitted(true)}
                className="bg-slate-900 text-white px-14 py-8 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-slate-800 transition-all hover:scale-105 shadow-2xl shadow-slate-900/40 active:scale-95 flex items-center gap-4"
              >
                Become a Collaborator
              </button>
            )}
          </div>

          <div className="relative group">
            {devSubmitted ? (
              <div className="bg-blue-600 text-white px-12 py-7 rounded-[2rem] font-black uppercase tracking-widest text-xs flex items-center gap-3 animate-in zoom-in duration-300 shadow-2xl shadow-blue-600/20">
                <FaUsersGear size={20} /> Developer Beta Joined!
              </div>
            ) : (
              <button 
                onClick={() => setDevSubmitted(true)}
                className="bg-white border-4 border-slate-100 text-slate-900 px-14 py-8 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:border-slate-900 transition-all hover:scale-105 active:scale-95 flex items-center gap-4 shadow-xl hover:shadow-2xl"
              >
                Become a Developer
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderTutorials = () => {
    const tutorials = [
      { title: "Building Responsive Layouts", time: "12:45", level: "Beginner", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop" },
      { title: "Advanced Animation Systems", time: "24:20", level: "Expert", img: "https://images.unsplash.com/photo-1550439062-609e1531270e?w=800&h=500&fit=crop" },
      { title: "Custom Theme Integration", time: "18:10", level: "Intermediate", img: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=500&fit=crop" }
    ];

    if (activeVideo) {
      return (
        <div className="h-full flex flex-col bg-slate-950 text-white overflow-hidden animate-in fade-in duration-700">
          <div className="p-8 md:p-12 flex items-center justify-between border-b border-white/5 bg-slate-900/50 backdrop-blur-3xl">
            <button 
              onClick={() => setActiveVideo(null)}
              className="flex items-center gap-4 font-black uppercase tracking-[0.2em] text-xs hover:text-blue-400 transition-all p-3 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10"
            >
              <FaRotateLeft /> Back to Library
            </button>
            <h3 className="font-black text-2xl hidden md:block uppercase tracking-tighter">{activeVideo.title}</h3>
            <div className="flex items-center gap-5">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] px-4 py-2 bg-blue-600 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)]">4K STREAM</span>
            </div>
          </div>
          <div className="flex-1 relative group cursor-pointer overflow-hidden bg-black">
            <img src={activeVideo.img} className="w-full h-full object-cover opacity-40 blur-[80px] scale-150" alt="Video Background" />
            <div className="absolute inset-x-8 inset-y-8 rounded-[3rem] overflow-hidden shadow-2xl shadow-black/80">
                <img src={activeVideo.img} className="w-full h-full object-cover" alt="Video Player Placeholder" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                    <div className="w-36 h-36 bg-white/10 backdrop-blur-3xl rounded-full flex items-center justify-center hover:scale-110 transition-all shadow-2xl border border-white/20 group/play">
                        <FaPlay size={50} className="ml-3 text-white group-hover/play:scale-125 transition-all" />
                    </div>
                </div>
            </div>
            
            {/* Player Controls Simulation */}
            <div className="absolute bottom-12 left-0 w-full p-12 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
              <div className="max-w-6xl mx-auto w-full bg-black/40 backdrop-blur-3xl p-10 rounded-[2.5rem] border border-white/10 shadow-2xl">
                <div className="w-full h-2 bg-white/10 rounded-full mb-10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.6)] animate-pulse"></div>
                </div>
                <div className="flex items-center justify-between px-4">
                  <div className="flex items-center gap-12">
                    <FaPause className="hover:text-blue-400 transition-all cursor-pointer" size={24} />
                    <FaVolumeHigh className="hover:text-blue-400 transition-all cursor-pointer" size={24} />
                    <span className="text-lg font-mono font-black tracking-[0.3em] text-blue-400">08:45 / {activeVideo.time}</span>
                  </div>
                  <FaExpand className="hover:text-blue-400 transition-all cursor-pointer" size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="p-10 md:p-24 h-full overflow-y-auto bg-white animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-24">
          <div className="max-w-xl">
            <div className="inline-block px-5 py-2 bg-orange-100 text-orange-600 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-8">Elite Tier Training</div>
            <h2 className="text-7xl font-black text-slate-900 uppercase tracking-tighter leading-[0.9] mb-6">Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600 italic">Gen-Z</span></h2>
            <p className="text-slate-400 font-black uppercase tracking-[0.25em] text-xs">Deep dive architecture for high-performance engineers</p>
          </div>
          <p className="text-slate-500 font-bold max-w-sm text-xl leading-relaxed opacity-80">Scale your technical authority with training developed by the Gen-Z core laboratory.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {tutorials.map((vid, i) => (
            <div key={i} className="group cursor-pointer" onClick={() => setActiveVideo(vid)}>
              <div className="relative aspect-[16/10] rounded-[4rem] overflow-hidden mb-10 shadow-2xl shadow-slate-200/80 border-8 border-white transition-all hover:border-blue-500/10 group-hover:-translate-y-4 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)]">
                <img src={vid.img} alt={vid.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms]" />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/40 transition-all flex items-center justify-center">
                  <div className="w-24 h-24 bg-white/20 backdrop-blur-2xl rounded-full flex items-center justify-center scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 border border-white/40 shadow-2xl">
                    <FaPlay className="text-white ml-2" size={32} />
                  </div>
                </div>
                <div className="absolute top-8 left-8">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-2xl shadow-2xl backdrop-blur-2xl border border-white/30 ${
                    vid.level === 'Beginner' ? 'bg-green-500/90 text-white' : 
                    vid.level === 'Expert' ? 'bg-red-500/90 text-white' : 'bg-blue-600/90 text-white'
                  }`}>
                    {vid.level}
                  </span>
                </div>
                <div className="absolute bottom-8 right-8 bg-slate-950/90 text-white text-[10px] font-black px-5 py-2.5 rounded-2xl backdrop-blur-2xl border border-white/10 uppercase tracking-[0.2em]">
                  {vid.time}
                </div>
              </div>
              <h4 className="text-3xl font-black text-slate-900 group-hover:text-blue-600 transition-all tracking-tighter leading-[1.1]">{vid.title}</h4>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-14 pointer-events-none animate-in fade-in duration-500">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-2xl transition-all pointer-events-auto"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="bg-white w-full max-w-[1600px] h-[95vh] rounded-[5rem] shadow-2xl relative z-10 overflow-hidden flex flex-col pointer-events-auto border-8 border-white/10 shadow-[0_0_150px_rgba(0,0,0,0.5)] scale-in-center animate-in zoom-in duration-500">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-12 right-12 z-50 w-16 h-16 bg-white/10 backdrop-blur-3xl rounded-full flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all shadow-2xl group border border-white/20 active:scale-90"
        >
          <FaXmark size={28} className="group-hover:rotate-180 transition-transform duration-700" />
        </button>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-hidden">
          {type === "Documentation" && renderDocumentation()}
          {type === "Community" && renderCommunity()}
          {type === "Tutorials" && renderTutorials()}
        </div>
      </div>
    </div>
  );
}
