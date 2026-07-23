import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { X, Gift, Sparkles, Trophy } from 'lucide-react';

const SECTORS = [
  { label: '₹20 Wallet', type: 'wallet' as const, bg: 'from-amber-500 to-yellow-600', text: 'text-zinc-950' },
  { label: '100 Points', type: 'points' as const, bg: 'from-emerald-500 to-teal-600', text: 'text-white' },
  { label: '₹50 OFF', type: 'coupon' as const, bg: 'from-blue-500 to-indigo-600', text: 'text-white' },
  { label: '₹50 Wallet', type: 'wallet' as const, bg: 'from-purple-500 to-pink-600', text: 'text-white' },
  { label: '200 Points', type: 'points' as const, bg: 'from-amber-400 to-orange-500', text: 'text-zinc-950' },
  { label: 'SAVE100', type: 'coupon' as const, bg: 'from-yellow-400 to-amber-500', text: 'text-black' },
];

export const DailyRewardWheelModal: React.FC = () => {
  const { isWheelOpen, setIsWheelOpen, spinWheelReward, triggerConfetti } = useApp();
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wonPrize, setWonPrize] = useState<string | null>(null);

  if (!isWheelOpen) return null;

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWonPrize(null);

    const randomIndex = Math.floor(Math.random() * SECTORS.length);
    const extraSpins = 5 * 360;
    const sectorAngle = 360 / SECTORS.length;
    const targetDegree = extraSpins + (360 - randomIndex * sectorAngle - sectorAngle / 2);

    setRotation(targetDegree);

    setTimeout(() => {
      setIsSpinning(false);
      const prize = SECTORS[randomIndex];
      setWonPrize(prize.label);
      spinWheelReward(prize.label, prize.type);
      triggerConfetti();
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-zinc-900 border border-amber-500/40 rounded-3xl p-6 max-w-sm w-full text-center relative shadow-[0_0_50px_rgba(245,158,11,0.3)] text-white"
      >
        <button
          onClick={() => setIsWheelOpen(false)}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1 rounded-full hover:bg-zinc-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-center gap-2 mb-1">
          <Gift className="w-6 h-6 text-amber-400 animate-bounce" />
          <h2 className="text-xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 uppercase">
            Daily Spin & Win
          </h2>
        </div>
        <p className="text-xs text-zinc-400 mb-6">Spin the golden wheel for instant wallet rewards & coupons!</p>

        {/* Wheel container */}
        <div className="relative w-64 h-64 mx-auto mb-6 flex items-center justify-center overflow-hidden rounded-full border-4 border-amber-400/80 shadow-[0_0_30px_rgba(234,179,8,0.4)]">
          {/* Wheel Pointer */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-amber-400 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" />

          {/* Rotating Wheel */}
          <motion.div
            style={{ transformOrigin: 'center center' }}
            animate={{ rotate: rotation }}
            transition={{ duration: 4, ease: [0.15, 0.9, 0.2, 1] }}
            className="w-full h-full relative rounded-full"
          >
            {SECTORS.map((sec, idx) => {
              const angle = (360 / SECTORS.length) * idx;
              return (
                <div
                  key={idx}
                  className="absolute inset-0 flex items-start justify-center pt-3"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  <div className={`text-[11px] font-black uppercase tracking-wider ${sec.text} flex items-center gap-1 drop-shadow-md`}>
                    <Sparkles className="w-3 h-3 inline" />
                    {sec.label}
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Center Pin */}
          <div className="absolute inset-0 m-auto w-12 h-12 bg-gradient-to-tr from-yellow-400 to-amber-600 rounded-full border-2 border-white shadow-lg flex items-center justify-center font-bold text-black text-xs z-10">
            FT
          </div>
        </div>

        {wonPrize ? (
          <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="bg-amber-500/20 border border-amber-500/50 rounded-2xl p-3 mb-4">
            <p className="text-xs text-amber-300 font-semibold uppercase">🎉 Winner!</p>

            <p className="text-lg font-extrabold text-white">{wonPrize}</p>
          </motion.div>
        ) : null}

        <button
          onClick={handleSpin}
          disabled={isSpinning}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-amber-400 hover:to-yellow-300 text-zinc-950 font-black tracking-wider uppercase shadow-[0_0_20px_rgba(245,158,11,0.5)] transition disabled:opacity-50"
        >
          {isSpinning ? 'Spinning Wheel...' : 'SPIN WHEEL NOW 🎡'}
        </button>
      </motion.div>
    </div>
  );
};
