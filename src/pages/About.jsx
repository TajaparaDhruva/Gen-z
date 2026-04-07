import React, { useState, useEffect } from 'react'
import { assets } from "../assets/assets";
import Footer from "../components/Footer";

export default function About() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    // Fetch Gallery Photos
    fetch("https://picsum.photos/v2/list?page=3&limit=6")
      .then((res) => res.json())
      .then((data) => setPhotos(data))
      .catch((err) => console.error("Error fetching photos:", err));
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* About Hero Section */}
      <section className="py-20 bg-amber-50">
        <div className="container mx-auto px-6 md:px-24 lg:px-40">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-black/80">
                Pioneering the <span className="text-amber-500">Future</span> of Brands
              </h1>
              <p className="text-xl text-black/60 leading-relaxed mb-8">
                At Gen-Z, we are more than just an agency. We are a team of visionaries, 
                creatives, and strategists dedicated to transforming brands for the digital age.
              </p>
              <div className="flex gap-4">
                <div className="bg-amber-400 p-4 rounded-2xl">
                  <span className="block text-2xl font-bold">10+</span>
                  <span className="text-sm">Years Experience</span>
                </div>
                <div className="bg-cyan-950 text-white p-4 rounded-2xl">
                  <span className="block text-2xl font-bold">500+</span>
                  <span className="text-sm">Projects Delivered</span>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src={assets.heroImg} 
                alt="About Gen-Z" 
                className="w-full h-auto rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section (Photos API) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-24 lg:px-40">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Our Creative Environment</h2>
              <p className="text-slate-500">
                A glimpse into the spaces where our ideas take shape. 
                Captured by creators around the world.
              </p>
            </div>
            <div className="text-amber-500 font-bold tracking-widest text-sm uppercase">
              #LifeAtGenZ
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {photos.length > 0 ? (
              photos.map((photo, index) => (
                <div 
                  key={index} 
                  className={`relative overflow-hidden rounded-3xl group ${index === 1 || index === 4 ? 'md:row-span-2' : ''}`}
                >
                  <img 
                    src={photo.download_url} 
                    alt={`Gallery ${index}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    style={{ minHeight: index === 1 || index === 4 ? '400px' : '250px' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <p className="text-white text-sm font-medium tracking-wide">
                      Captured by {photo.author}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              [...Array(6)].map((_, i) => (
                <div key={i} className="h-64 bg-slate-100 animate-pulse rounded-3xl"></div>
              ))
            )}
          </div>
        </div>
      </section>
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 md:px-24 lg:px-40">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-amber-400 rounded-xl mb-6 flex items-center justify-center font-bold text-xl">1</div>
              <h3 className="text-2xl font-semibold mb-4">Innovation First</h3>
              <p className="text-black/60">We never settle for the status quo. We push boundaries to find unique solutions.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-amber-400 rounded-xl mb-6 flex items-center justify-center font-bold text-xl">2</div>
              <h3 className="text-2xl font-semibold mb-4">Client Centric</h3>
              <p className="text-black/60">Your success is our success. We work as partners, not just vendors.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-amber-400 rounded-xl mb-6 flex items-center justify-center font-bold text-xl">3</div>
              <h3 className="text-2xl font-semibold mb-4">Result Driven</h3>
              <p className="text-black/60">We focus on measurable outcomes that drive real growth for your business.</p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}