import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaCheckCircle } from 'react-icons/fa'

function Footer() {
    const [email, setEmail] = useState("");
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email) return;

        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsSubscribed(true);
        }, 1000);
    };

    return (
        <footer className="bg-[#0f172a] text-gray-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

                <div>
                    <h2 className="text-2xl font-bold text-white">
                        Gen<span className="text-yellow-500">-Z</span>
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-slate-400">
                        Helping brands grow with strategy, creativity and technology.
                    </p>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4 tracking-wider uppercase text-xs">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><Link to="/" className="hover:text-yellow-500 transition-colors">Home</Link></li>
                        <li><Link to="/about" className="hover:text-yellow-500 transition-colors">About</Link></li>
                        <li><Link to="/career" className="hover:text-yellow-500 transition-colors">Career</Link></li>
                        <li><Link to="/contact" className="hover:text-yellow-500 transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4 tracking-wider uppercase text-xs">Services</h3>
                    <ul className="space-y-2">
                        <li className="hover:text-yellow-500 transition-colors cursor-default">UI/UX Design</li>
                        <li className="hover:text-yellow-500 transition-colors cursor-default">Web Development</li>
                        <li className="hover:text-yellow-500 transition-colors cursor-default">Brand Strategy</li>
                        <li className="hover:text-yellow-500 transition-colors cursor-default">SEO</li>
                        <li className="hover:text-yellow-500 transition-colors cursor-default">Digital Marketing</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-4 tracking-wider uppercase text-xs">Newsletter</h3>
                    {!isSubscribed ? (
                        <>
                            <p className="text-sm mb-4 text-slate-400">
                                Subscribe to get updates about our latest projects.
                            </p>

                            <form className="flex group" onSubmit={handleSubscribe}>
                                <input
                                    required
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter email"
                                    className="w-full px-4 py-2 rounded-l-md text-black outline-none bg-gray-100 focus:bg-white transition-all border-y border-l border-transparent focus:border-yellow-500/50"
                                />
                                <button 
                                    type="submit"
                                    disabled={isLoading}
                                    className="bg-yellow-500 hover:bg-yellow-400 px-6 rounded-r-md text-black font-bold transition-all disabled:opacity-70 disabled:cursor-not-allowed min-w-[80px] flex items-center justify-center"
                                >
                                    {isLoading ? (
                                        <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                                    ) : "Join"}
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 animate-in zoom-in-95 duration-500">
                            <div className="w-10 h-10 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-3">
                                <FaCheckCircle size={20} />
                            </div>
                            <h4 className="text-white font-bold mb-1">Subscribed!</h4>
                            <p className="text-xs text-slate-400">You're on the list. Check your inbox soon.</p>
                        </div>
                    )}
                </div>

            </div>

            <div className="border-t border-slate-800 mt-12 pt-6 text-center text-sm text-slate-500">
                &copy; {new Date().getFullYear()} Gen-Z . All rights reserved.
            </div>
        </footer>
    )
}

export default Footer;