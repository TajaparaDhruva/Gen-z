import React, { useState } from 'react'
import { assets } from "../assets/assets";
import Footer from "../components/Footer";
import JobApplyModal from "../components/JobApplyModal";

export default function Career() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState("");

  const handleApply = (role) => {
    setSelectedJob(role);
    setIsModalOpen(true);
  };

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* ... Hero and other sections remain same ... */}
      <section className="py-20 bg-cyan-950 text-white">
        <div className="container mx-auto px-6 md:px-24 lg:px-40 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Help us <span className="text-amber-400">Build</span> the Future
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            We're looking for passionate individuals to join our team of creatives and strategists.
            Check out our open positions below.
          </p>
          <button 
            onClick={() => document.getElementById('open-positions').scrollIntoView({ behavior: 'smooth' })}
            className="bg-amber-400 text-black font-bold px-8 py-4 rounded-full hover:scale-105 transition"
          >
            View Openings
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-amber-50/30">
        <div className="container mx-auto px-6 md:px-24 lg:px-40">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Years of Experience", value: "5+" },
              { label: "Projects Delivered", value: "200+" },
              { label: "Happy Clients", value: "50+" },
              { label: "Team Members", value: "15+" }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl border border-amber-100 shadow-sm hover:shadow-md transition-all duration-300 text-center group">
                <div className="text-4xl md:text-5xl font-black text-amber-500 mb-2 group-hover:scale-110 transition-transform">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-slate-500 font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20">
        <div className="container mx-auto px-6 md:px-24 lg:px-40">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-8">Why Join Gen-Z?</h2>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="text-amber-500 font-bold text-xl">✓</div>
                  <div>
                    <h4 className="font-semibold text-lg">Flexible Work Culture</h4>
                    <p className="text-black/60">Work from anywhere or join us in our creative hubs.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="text-amber-500 font-bold text-xl">✓</div>
                  <div>
                    <h4 className="font-semibold text-lg">Continuous Learning</h4>
                    <p className="text-black/60">We invest in your growth with workshops and certifications.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="text-amber-500 font-bold text-xl">✓</div>
                  <div>
                    <h4 className="font-semibold text-lg">Modern Tech Stack</h4>
                    <p className="text-black/60">Work with the latest tools and technologies in the industry.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img src={assets.work1Img} alt="Work Culture" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="open-positions" className="py-20 bg-amber-50">
        <div className="container mx-auto px-6 md:px-24 lg:px-40">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">Open Positions</h2>
          <div className="space-y-4">
            {[
              { role: "Frontend Developer", type: "Full-time", location: "Remote" },
              { role: "UI/UX Designer", type: "Full-time", location: "Hybrid" },
              { role: "Social Media Strategist", type: "Part-time", location: "Remote" },
            ].map((job, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-center hover:shadow-md transition border border-amber-100">
                <div>
                  <h3 className="text-xl font-bold">{job.role}</h3>
                  <p className="text-black/50">{job.type} • {job.location}</p>
                </div>
                <button 
                  onClick={() => handleApply(job.role)}
                  className="mt-4 md:mt-0 bg-cyan-950 text-white px-6 py-2 rounded-full hover:bg-black transition active:scale-95"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />

      {/* Application Modal */}
      <JobApplyModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        jobTitle={selectedJob} 
      />
    </div>
  )
}
