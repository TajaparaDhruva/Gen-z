import React, { useState } from "react";
import { FaArrowRightLong, FaBars, FaXmark } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";

export default function Nav() {
  const [showMenu, setMenu] = useState(false);
  const navigate = useNavigate();
  const activeUser = JSON.parse(localStorage.getItem("genz_active_user"));

  const handleLogout = () => {
    localStorage.removeItem("genz_active_user");
    navigate("/login");
  };

  return (
    <div className="w-full fixed top-0 z-50 backdrop-blur-2xl">
      <div className="flex items-center justify-between px-6 py-8 sm:px-12 md:px-24 lg:px-40 border-2">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <span className="text-2xl font-bold">Gen-Z</span>
          <div className="w-4 h-4 bg-amber-500 rounded-full"></div>
        </Link>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center space-x-8 font-semibold">
          <Link to="/" className="hover:text-amber-500 transition">Home</Link>
          <Link to="/about" className="hover:text-amber-500 transition">About</Link>
          <Link to="/career" className="hover:text-amber-500 transition">Career</Link>
          <Link to="/support" className="hover:text-amber-500 transition">Support</Link>
        </div>

        {/* CONTACT BUTTON & AUTH */}
        <div className="hidden sm:flex items-center gap-6">
          {activeUser ? (
            <div className="flex items-center gap-4">
              <span className="text-slate-900 font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-[10px]">
                  {activeUser.username[0].toUpperCase()}
                </div>
                {activeUser.username}
              </span>
              <button 
                onClick={handleLogout}
                className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors uppercase tracking-widest border border-red-200 px-3 py-1 rounded-lg"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-slate-900 font-bold hover:text-amber-500 transition-colors uppercase tracking-wider text-sm">
                Login
              </Link>
              <button 
                onClick={() => navigate('/signup')}
                className="px-6 py-3 flex items-center gap-3 bg-amber-300 rounded-2xl font-bold hover:bg-amber-400 transition-all hover:scale-105 shadow-lg shadow-amber-300/20 uppercase tracking-widest text-xs"
              >
                Get Started
                <FaArrowRightLong />
              </button>
            </>
          )}
        </div>

        {/* MOBILE MENU ICON */}
        <div className="md:hidden">
          {showMenu ? (
            <FaXmark
              onClick={() => setMenu(false)}
              className="text-2xl cursor-pointer"
            />
          ) : (
            <FaBars
              onClick={() => setMenu(true)}
              className="text-2xl cursor-pointer"
            />
          )}
        </div>

        {/* MOBILE MENU */}
        {showMenu && (
          <div className="absolute top-full left-0 w-full bg-white border-b-2 md:hidden flex flex-col p-6 space-y-4 font-semibold shadow-xl">
             <Link to="/" onClick={() => setMenu(false)}>Home</Link>
             <Link to="/about" onClick={() => setMenu(false)}>About</Link>
             <Link to="/career" onClick={() => setMenu(false)}>Career</Link>
             <Link to="/support" onClick={() => setMenu(false)}>Support</Link>
             <div className="flex flex-col gap-4 pt-4 border-t border-slate-100">
                <Link to="/login" onClick={() => setMenu(false)} className="px-6 py-4 bg-slate-50 rounded-2xl text-center">Login</Link>
                <Link to="/signup" onClick={() => setMenu(false)} className="px-6 py-4 bg-amber-300 rounded-2xl text-center">Get Started</Link>
             </div>
          </div>
        )}

      </div>
    </div>
  );
}