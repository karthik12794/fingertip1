import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { Trophy, Sparkles, X, Gift } from 'lucide-react';

export const CelebrationModal: React.FC = () => {
  const { celebrationModalData, setCelebrationModalData, triggerConfetti } = useApp();

  if (!celebrationModalData) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          className="bg-zinc-900 border-2 border-amber-400 rounded-3xl p-8 max-w-sm w-full text-center relative shadow-[0_0_80px_rgba(245,158,11,0.5)] text-white"
        >
          <button
            onClick={() => setCelebrationModalData(null)}
            className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1 rounded-full hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-amber-500 to-yellow-300 mx-auto flex items-center justify-center text-4xl shadow-xl mb-4 animate-bounce">
            {celebrationModalData.icon || '🎉'}
          </div>

          <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 uppercase tracking-wide mb-2">
            {celebrationModalData.title}
          </h2>

          <p className="text-sm text-zinc-300 mb-6 font-medium">
            {celebrationModalData.subtitle}
          </p>

          <button
            onClick={() => {
              triggerConfetti();
              setCelebrationModalData(null);
            }}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider hover:brightness-110 transition shadow-lg"
          >
            CLAIM & CONTINUE 🏆
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
