import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, Search, Star, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export const HelpCenterModal: React.FC = () => {
  const { isHelpOpen, setIsHelpOpen, triggerConfetti, addNotification } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'faq' | 'feedback'>('faq');

  // Feedback form
  const [feedbackText, setFeedbackText] = useState('');
  const [rating, setRating] = useState(5);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isHelpOpen) return null;

  const filteredFaqs = FAQ_ITEMS.filter(
    (item) =>
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText) return;

    setIsSubmitted(true);
    triggerConfetti();
    addNotification({
      title: 'Feedback Received ❤️',
      message: 'Thank you for helping us improve FingerTip Services!',
      type: 'system',
    });

    setTimeout(() => {
      setIsSubmitted(false);
      setFeedbackText('');
      setIsHelpOpen(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-lg bg-neutral-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-white max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={() => setIsHelpOpen(false)}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white"
        >
          ✕
        </button>

        <div className="flex bg-neutral-950 p-1 rounded-2xl border border-neutral-800 mb-6">
          <button
            onClick={() => setActiveTab('faq')}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl ${
              activeTab === 'faq' ? 'bg-amber-500 text-black' : 'text-neutral-400'
            }`}
          >
            Help & FAQs
          </button>
          <button
            onClick={() => setActiveTab('feedback')}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl ${
              activeTab === 'feedback' ? 'bg-amber-500 text-black' : 'text-neutral-400'
            }`}
          >
            Submit Feedback
          </button>
        </div>

        {activeTab === 'faq' ? (
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search help topics & questions..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white outline-none focus:border-amber-400"
              />
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {filteredFaqs.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800">
                  <h4 className="font-bold text-xs text-amber-300 mb-1">{faq.q}</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            {isSubmitted ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="text-xl font-bold text-white">Thank You For Your Feedback!</h4>
                <p className="text-xs text-neutral-400">Your response has been saved.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitFeedback} className="space-y-4">
                <div className="text-center">
                  <p className="text-xs text-neutral-400 mb-2">Rate your app experience</p>
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 hover:scale-125 transition-transform"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            star <= rating ? 'text-amber-400 fill-amber-400' : 'text-neutral-700'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={4}
                  required
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Share your thoughts, feature suggestions, or feedback..."
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-white outline-none focus:border-amber-400"
                />

                <button
                  type="submit"
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs rounded-xl flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Feedback</span>
                </button>
              </form>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};
