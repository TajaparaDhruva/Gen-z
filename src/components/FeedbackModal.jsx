import React, { useState } from 'react';
import { HiXMark, HiCheckCircle, HiStar, HiChatBubbleLeftEllipsis } from 'react-icons/hi2';

const FeedbackModal = ({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedback, setFeedback] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden relative animate-in zoom-in-95 duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
        >
          <HiXMark size={24} />
        </button>

        {!isSubmitted ? (
          <div className="p-8 md:p-10">
            <header className="text-center mb-8">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-4 rotate-3 group-hover:rotate-0 transition-transform">
                <HiChatBubbleLeftEllipsis size={32} />
              </div>
              <h2 className="text-2xl font-bold text-cyan-950">We value your feedback</h2>
              <p className="text-gray-500 mt-2">
                Help us improve our services by sharing your experience.
              </p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Star Rating */}
              <div className="flex flex-col items-center gap-2">
                <label className="text-sm font-semibold text-gray-700">How would you rate us?</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                      className="transition-transform active:scale-90"
                    >
                      <HiStar 
                        size={32} 
                        className={`${
                          (hover || rating) >= star ? 'text-amber-400' : 'text-gray-200'
                        } transition-colors duration-200`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Feedback Text */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Your comments</label>
                <textarea
                  required
                  rows="4"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Tell us what you loved or what we can improve..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 outline-none transition-all resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={!rating}
                className="w-full bg-cyan-950 text-white font-bold py-4 rounded-xl hover:bg-black hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-cyan-900/10 mt-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                Send Feedback
              </button>
            </form>
          </div>
        ) : (
          <div className="p-12 text-center animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <HiCheckCircle size={40} />
            </div>
            <h2 className="text-3xl font-bold text-cyan-950 mb-2">Thank You!</h2>
            <p className="text-gray-500 mb-8 max-w-xs mx-auto">
              Your feedback helps us grow and serve you better. We really appreciate it!
            </p>
            <button 
              onClick={onClose}
              className="px-8 py-3 bg-cyan-100 text-cyan-700 font-bold rounded-xl hover:bg-cyan-200 transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackModal;
