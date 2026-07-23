import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Award, Sparkles, Star, CheckCircle2, Heart, Gift, Flame, ArrowRight, X, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const GrandCelebrationModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { user, triggerConfetti } = useApp();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
      <motion.div
        initial={{ scale: 0.6, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.6, opacity: 0 }}
        transition={{ duration: 0.8, type: 'spring', damping: 12 }}
        className="relative w-full max-w-xl bg-neutral-950 border-2 border-amber-500/60 rounded-3xl p-8 shadow-[0_0_80px_rgba(245,158,11,0.5)] text-center text-white space-y-6 overflow-hidden"
      >
        {/* Confetti Explosion Trigger Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* FEATURE 250: Golden Trophy & Fireworks Emblem */}
        <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-amber-500/30 animate-ping" />
          <div className="p-6 rounded-3xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-700 text-black shadow-2xl flex items-center justify-center border-4 border-white animate-bounce">
            <Trophy className="w-12 h-12 text-black" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-amber-500/20 border border-amber-400 text-amber-300 text-xs font-black uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            <span>Feature 250 - Grand Celebration Suite</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500">
            100th Milestone Booking Completed!
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300">
            Congratulations <span className="text-amber-400 font-extrabold">{user?.name || 'Karthik Kandimalla'}</span>! You have unlocked the <span className="text-amber-400 font-bold font-mono">Diamond VIP Badge</span> & <span className="text-emerald-400 font-bold">₹120 Loyalty Cashback</span>.
          </p>
        </div>

        {/* FEATURE 249: Customer Appreciation Savings Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-950 to-black border border-amber-500/40 text-center space-y-1">
          <div className="text-[10px] font-mono text-amber-400 uppercase font-extrabold flex items-center justify-center gap-1">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            <span>Customer Appreciation Summary (Feature 249)</span>
          </div>
          <div className="text-2xl font-black text-emerald-400 font-mono">
            Thank You! You Saved ₹120 This Month 🎉
          </div>
          <p className="text-[10px] text-neutral-400">
            Zero Platform Fee applied for Diamond VIP users.
          </p>
        </div>

        {/* FEATURE 226: User Milestones Badges Grid */}
        <div>
          <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">
            Your Unlocked Milestones (Feature 226)
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: '1st Booking', icon: '🌱', active: true },
              { label: '5th Booking', icon: '⭐', active: true },
              { label: '10th Booking', icon: '🔥', active: true },
              { label: '25th Booking', icon: '🏆', active: true },
            ].map((m) => (
              <div
                key={m.label}
                className="p-2.5 rounded-2xl bg-neutral-900 border border-amber-500/40 text-center space-y-1"
              >
                <div className="text-xl">{m.icon}</div>
                <div className="text-[9px] font-black text-amber-300">{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            triggerConfetti();
            onClose();
          }}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-amber-500/30 cursor-pointer transition"
        >
          Claim Diamond VIP Trophy & Close 🎉
        </button>
      </motion.div>
    </div>
  );
};
