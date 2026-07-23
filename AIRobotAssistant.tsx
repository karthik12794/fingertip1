import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, MessageSquare, Sparkles, Send, X, ThumbsUp, Volume2, ShieldCheck, Zap, Wrench, RefreshCw, CheckCircle, Flame, Gift } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AIRobotAssistant: React.FC = () => {
  const { user, soundEnabled, speakText, triggerDynamicIsland, setSelectedCategory, addNotification } = useApp();
  
  const [isOpenChat, setIsOpenChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; actionCategory?: string }>>([
    {
      sender: 'ai',
      text: `Hello ${user?.name.split(' ')[0] || 'Karthik'} 👋! I am your AI FingerTip Home Assistant. Need an Electrician or Plumber today?`,
    },
    {
      sender: 'ai',
      text: `Based on your recent booking history, we predict you might need AC Service tuning before summer peak!`,
      actionCategory: 'AC Repair',
    },
  ]);

  const [inputMsg, setInputMsg] = useState('');
  const [showDrone, setShowDrone] = useState(true);
  const [showRobotWalker, setShowRobotWalker] = useState(true);
  const [showSuccessThumbsUp, setShowSuccessThumbsUp] = useState(false);

  // Time-based AI Smart Greeting (Feature 165)
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning 🌅';
    if (hour < 17) return 'Good Afternoon ☀️';
    return 'Good Evening 🌙';
  };

  // Speak AI Voice Greeting once on load (Feature 103)
  useEffect(() => {
    const timer = setTimeout(() => {
      speakText(`${getGreeting()} ${user?.name.split(' ')[0] || 'Karthik'}. Welcome to FingerTip Home Services.`);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    setChatMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setInputMsg('');

    // AI smart response logic
    setTimeout(() => {
      const lower = userText.toLowerCase();
      let aiText = `I can help you schedule trusted home partners for ${userText}.`;
      let actCat: string | undefined = undefined;

      if (lower.includes('electric') || lower.includes('spark') || lower.includes('light')) {
        aiText = 'Found 8 certified Electricians nearby with 4.9⭐ rating. Click below to view!';
        actCat = 'Electrician';
      } else if (lower.includes('leak') || lower.includes('plumb') || lower.includes('water')) {
        aiText = 'Detected Plumbing issue inquiry. Our emergency plumbers arrive in 15 mins!';
        actCat = 'Plumber';
      } else if (lower.includes('ac') || lower.includes('cool')) {
        aiText = 'AC Jet Wash Deep Cleaning available at 30% OFF today!';
        actCat = 'AC Repair';
      } else {
        aiText = `Understood! I am searching certified partners for "${userText}" in your area.`;
      }

      setChatMessages((prev) => [...prev, { sender: 'ai', text: aiText, actionCategory: actCat }]);
      speakText(aiText);
    }, 600);
  };

  return (
    <>
      {/* FEATURE 156: Floating AI Drone flying across screen */}
      {showDrone && (
        <motion.div
          initial={{ x: -100, y: 80 }}
          animate={{
            x: ['0vw', '85vw', '10vw'],
            y: [80, 120, 90],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          className="fixed top-20 z-40 pointer-events-none hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 border border-amber-400/50 text-amber-300 text-[10px] font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)] backdrop-blur-md"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <Bot className="w-4 h-4 text-amber-400 animate-bounce" />
          <span>AI Security Drone Scanning Area</span>
        </motion.div>
      )}

      {/* FEATURE 102 & 92: Floating AI Assistant Robot Widget */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* Quick Speech Bubble */}
        {!isOpenChat && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="p-3.5 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-950 to-black border border-amber-500/40 shadow-2xl text-white max-w-xs backdrop-blur-md flex items-center gap-3 cursor-pointer hover:border-amber-400 transition"
            onClick={() => setIsOpenChat(true)}
          >
            <div className="relative p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Bot className="w-6 h-6 animate-pulse" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-black" />
            </div>
            <div className="text-left space-y-0.5">
              <div className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-extrabold flex items-center gap-1">
                <span>{getGreeting()}</span>
                <Sparkles className="w-3 h-3 text-amber-300" />
              </div>
              <div className="text-xs font-bold text-neutral-100">
                Need an Electrician or Plumber?
              </div>
              <div className="text-[10px] text-amber-400 font-extrabold underline">
                1-Click AI Booking Assistant →
              </div>
            </div>
          </motion.div>
        )}

        {/* Main Floating Robot Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setIsOpenChat(!isOpenChat)}
          className="relative p-4 rounded-full bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black shadow-[0_0_30px_rgba(245,158,11,0.6)] cursor-pointer flex items-center justify-center border-2 border-white/80"
        >
          <Bot className="w-7 h-7 text-black" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-black" />
          </span>
        </motion.button>
      </div>

      {/* FEATURE 118: AI CHAT HISTORY MODAL */}
      <AnimatePresence>
        {isOpenChat && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-full max-w-sm bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl text-white overflow-hidden flex flex-col h-[480px]"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-black/20 text-black">
                  <Bot className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-sm font-black tracking-wide leading-none">AI Home Robot Assistant</h3>
                  <p className="text-[10px] font-bold text-black/80 mt-0.5">Feature 92 & 118 - Live AI Predictions</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpenChat(false)}
                className="p-1.5 rounded-full hover:bg-black/10 text-black transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-neutral-950">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[82%] p-3 rounded-2xl text-xs font-medium shadow-md ${
                      msg.sender === 'user'
                        ? 'bg-amber-500 text-black font-extrabold rounded-br-none'
                        : 'bg-neutral-900 border border-neutral-800 text-neutral-100 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.actionCategory && (
                    <button
                      onClick={() => {
                        setSelectedCategory(msg.actionCategory as any);
                        triggerDynamicIsland('AI Category Filter', `Filtered suppliers for ${msg.actionCategory}`);
                        setIsOpenChat(false);
                      }}
                      className="mt-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/50 text-amber-400 font-extrabold text-[10px] hover:bg-amber-500 hover:text-black transition flex items-center gap-1"
                    >
                      <Zap className="w-3 h-3" />
                      <span>Book {msg.actionCategory} Now →</span>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* AI Service Prediction Banner (Feature 186) */}
            <div className="p-2 bg-neutral-900 border-t border-neutral-800 text-[10px] text-amber-400 font-extrabold flex items-center justify-between px-4">
              <span>🔮 AI Predicted Likely Next Service:</span>
              <span className="underline cursor-pointer" onClick={() => setSelectedCategory('Plumber')}>Plumbing Checkup</span>
            </div>

            {/* Input Footer */}
            <form onSubmit={handleSendMessage} className="p-3 bg-neutral-900 border-t border-neutral-800 flex items-center gap-2">
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Ask AI e.g. Fix leaking tap..."
                className="flex-1 bg-black border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="p-2.5 bg-amber-500 hover:bg-amber-400 text-black rounded-xl cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
