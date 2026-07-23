import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShieldCheck, DoorClosed, Wrench, Home, RefreshCw, X, Bot } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SurpriseWelcomeModal: React.FC = () => {
  const { user } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [welcomeType, setWelcomeType] = useState<number>(1);

  useEffect(() => {
    // Pick random welcome animation type (1 to 5)
    const randomType = Math.floor(Math.random() * 5) + 1;
    setWelcomeType(randomType);

    // Show popup once after 1.5 seconds on app start
    const timer = setTimeout(() => {
      setShowModal(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!showModal) return null;

  const getAnimationTitle = () => {
    switch (welcomeType) {
      case 1:
        return '🚪 Golden Smart Door Welcome';
      case 2:
        return '🌀 3D Holographic Portal Opening';
      case 3:
        return '🧰 Express Worker Toolbox Entrance';
      case 4:
        return '🏠 AI Smart Home Diagnostics Mode';
      default:
        return '🤖 AI Robot Concierge Greeting';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.8, type: 'spring', damping: 12 }}
          className="relative w-full max-w-lg bg-neutral-950 border-2 border-amber-500/50 rounded-3xl p-8 shadow-[0_0_60px_rgba(245,158,11,0.4)] text-center text-white space-y-6"
        >
          {/* Close Button */}
          <button
            onClick={() => setShowModal(false)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Random Animation Emblem */}
          <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-amber-500/20 animate-ping" />
            <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-500 via-yellow-400 to-amber-600 text-black shadow-2xl flex items-center justify-center border-2 border-white">
              {welcomeType === 1 && <DoorClosed className="w-10 h-10 text-black" />}
              {welcomeType === 2 && <RefreshCw className="w-10 h-10 text-black animate-spin" />}
              {welcomeType === 3 && <Wrench className="w-10 h-10 text-black" />}
              {welcomeType === 4 && <Home className="w-10 h-10 text-black" />}
              {welcomeType === 5 && <Bot className="w-10 h-10 text-black" />}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-amber-400 font-mono font-extrabold text-xs uppercase tracking-widest flex items-center justify-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Feature 190 - Random Welcome Animation #{welcomeType}</span>
            </div>
            <h2 className="text-2xl font-black text-white">{getAnimationTitle()}</h2>
            <p className="text-xs text-neutral-300">
              Welcome back, <span className="text-amber-400 font-bold">{user?.name || 'Karthik Kandimalla'}</span>! All 20 home service categories are live in your area.
            </p>
          </div>

          <button
            onClick={() => setShowModal(false)}
            className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs tracking-wider uppercase shadow-lg shadow-amber-500/20 cursor-pointer transition"
          >
            Explore Services Dashboard →
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
