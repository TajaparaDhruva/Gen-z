import React, { useState } from 'react'
import { assets } from "../assets/assets.js"
import { useNavigate } from 'react-router-dom'
import FeedbackModal from './FeedbackModal.jsx'

export default function Hero() {
    const navigate = useNavigate();
    const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

    return (
        // // Parent div for new section to consume all the contents....
        <div className='w-full py-40 ' >
            {/* Container section */}
            <div className='container  mx-auto '>
                {/* div element which will contain the images and information */}
                <div className='flex items-center justify-center gap-6 mx-auto w-full  rounded-full bg-amber-400 py-1 mb-10 md:w-[30%]'>
                    {/* Four overlapped images */}
                    <div className='flex items-center -space-x-3'>
                        <img className='w-8 h-8 rounded-full object-cover object-center' src={assets.profile1Img} alt="" />
                        <img className='w-8 h-8 rounded-full object-cover object-center' src={assets.profile2Img} alt="" />
                        <img className='w-8 h-8 rounded-full object-cover object-center' src={assets.profile3Img} alt="" />
                        <img className='w-8 h-8 rounded-full object-cover object-center' src={assets.profile4Img} alt="" />
                    </div>
                    <span className="text-sm font-medium">Trusted by 10k+ Clients</span>
                </div>

                {/* Parargraph content */}
                <h1 className='text-center text-4xl font-bold text-black/80 mb-6 sm:text-5xl md:text-6xl lg:text-7xl'>
                    We Grow brands with
                    <br />
                    <span className='text-amber-500'>Professional</span> Strategy
                </h1>

                {/* Large Statment paragraph */}
                <p className='text-center font-medium text-xl text-gray-600 max-w-2xl mx-auto px-2 mb-10'>At our agency, we take pride
                     that deliver the projects that have creativity, strategy, and technology. </p>

                {/* Two buttons -> contact us and feedback */}
                <div className='flex items-center justify-center gap-6'>
                    <button 
                        onClick={() => navigate('/contact')}
                        className='font-bold bg-amber-500 text-black px-8 py-3 rounded-full hover:bg-amber-600 hover:scale-105 active:scale-95 duration-150 transition cursor-pointer shadow-lg shadow-amber-200'
                    >
                        Contact us
                    </button>
                    <button 
                        onClick={() => setIsFeedbackOpen(true)}
                        className='font-bold bg-cyan-950 text-white px-8 py-3 rounded-full hover:bg-black hover:scale-105 active:scale-95 duration-150 transition cursor-pointer shadow-lg shadow-cyan-900/10'
                    >
                        Feedback
                    </button>
                </div>

                {/* Hero image */}
                <div className='mt-16 mx-auto max-w-5xl rounded-3xl overflow-hidden shadow-2xl border-4 border-white'>
                    <img className='w-full h-full object-center' src={assets.heroImg} alt="Hero" />
                </div>
            </div>

            <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
        </div>
    )
}