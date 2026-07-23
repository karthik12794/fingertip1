import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Calendar as CalendarIcon, Music, Volume2, VolumeX, Star, CreditCard, QrCode, Smile, ChevronDown, Check, Zap, Sparkles, MessageSquare, ThumbsUp, Flame, Gift } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SmartWidgetsSuite: React.FC = () => {
  const { soundEnabled, setSoundEnabled, triggerDynamicIsland, bookings } = useApp();

  // Feature 131: Live Digital Clock
  const [timeStr, setTimeStr] = useState('');
  useEffect(() => {
    const updateTime = () => setTimeStr(new Date().toLocaleTimeString());
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Feature 173: Countdown Offer Timer
  const [countdown, setCountdown] = useState({ hours: 2, minutes: 15, seconds: 33 });
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Feature 137: Rating Star explosion
  const [selectedStarRating, setSelectedStarRating] = useState(5);
  const [starExplode, setStarExplode] = useState(false);

  // Feature 124: FAQ Accordion state
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How fast does an Emergency Service partner arrive?',
      a: 'FingerTip Emergency Dispatch assigns the nearest partner within 2 km. Average arrival time is 5 to 15 minutes.',
    },
    {
      q: 'Are all home repair partners background verified?',
      a: 'Yes, every supplier undergoes 100% Aadhaar, Police, and Skill certification checks before being listed.',
    },
    {
      q: 'Can I pay after service completion?',
      a: 'Yes! You can pay using FingerTip Wallet, UPI QR code, Credit Card, or Cash after work completion.',
    },
  ];

  const handleStarClick = (rating: number) => {
    setSelectedStarRating(rating);
    setStarExplode(true);
    triggerDynamicIsland('Rating Saved ⭐', `Given ${rating} Star Rating with Explosion Effect!`);
    setTimeout(() => setStarExplode(false), 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* OFFER COUNTDOWN BANNER & LIVE CLOCK (Feature 131, 168 & 173) */}
      <div className="bg-gradient-to-r from-neutral-900 via-neutral-950 to-black border border-amber-500/30 rounded-3xl p-4 sm:p-6 text-white flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500 text-black">
            <Clock className="w-6 h-6 text-black animate-spin" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
                LIVE TIME: {timeStr}
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <h3 className="text-base font-black text-white">Flash Discount Offer Ending Soon!</h3>
          </div>
        </div>

        {/* Countdown Counter */}
        <div className="flex items-center gap-2">
          <div className="bg-neutral-950 border border-neutral-800 px-3 py-2 rounded-xl text-center">
            <div className="text-lg font-black text-amber-400 font-mono">0{countdown.hours}</div>
            <div className="text-[9px] font-bold text-neutral-500 uppercase">Hours</div>
          </div>
          <span className="text-amber-400 font-bold">:</span>
          <div className="bg-neutral-950 border border-neutral-800 px-3 py-2 rounded-xl text-center">
            <div className="text-lg font-black text-amber-400 font-mono">
              {countdown.minutes < 10 ? `0${countdown.minutes}` : countdown.minutes}
            </div>
            <div className="text-[9px] font-bold text-neutral-500 uppercase">Mins</div>
          </div>
          <span className="text-amber-400 font-bold">:</span>
          <div className="bg-neutral-950 border border-neutral-800 px-3 py-2 rounded-xl text-center">
            <div className="text-lg font-black text-amber-400 font-mono">
              {countdown.seconds < 10 ? `0${countdown.seconds}` : countdown.seconds}
            </div>
            <div className="text-[9px] font-bold text-neutral-500 uppercase">Secs</div>
          </div>
        </div>

        {/* Feature 168: Fake Online Chat Count */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-extrabold">
          <MessageSquare className="w-4 h-4 animate-bounce text-emerald-400" />
          <span>24 Agents Online Live</span>
        </div>
      </div>

      {/* TWO COLUMN GRID: 3D PAYMENT CARD & ANIMATED STAR RATING */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* FEATURE 134: 3D ROTATING PAYMENT CARD & QR (Feature 135) */}
        <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 text-white space-y-4 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
              <CreditCard className="w-3.5 h-3.5" />
              <span>Feature 134 & 135 - 3D Card & QR</span>
            </div>
            <QrCode className="w-5 h-5 text-amber-400" />
          </div>

          {/* 3D Card */}
          <motion.div
            whileHover={{ rotateY: 20, rotateX: -10, scale: 1.02 }}
            className="p-6 rounded-3xl bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-700 text-black shadow-2xl space-y-6 relative overflow-hidden border-2 border-white/80 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-black uppercase tracking-widest">FINGERTIP VIP PASS</span>
              <Sparkles className="w-6 h-6 text-black" />
            </div>

            <div className="w-12 h-9 rounded-lg bg-amber-200 border border-amber-400 shadow-inner" />

            <div className="space-y-1 font-mono">
              <div className="text-lg font-black tracking-widest">4872 •••• •••• 9012</div>
              <div className="flex justify-between text-[10px] font-bold">
                <span>CARD HOLDER: KARTHIK K.</span>
                <span>EXP: 08/29</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* FEATURE 137: ANIMATED STAR RATING EXPLOSION */}
        <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 text-white space-y-4 shadow-xl backdrop-blur-md flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
              <Star className="w-3.5 h-3.5" />
              <span>Feature 137 - Interactive Star Explosion</span>
            </div>
            <h3 className="text-lg font-black text-white">Rate Service Quality</h3>
            <p className="text-xs text-neutral-400">Click stars to test exploding star animation</p>
          </div>

          <div className="relative py-4 flex items-center justify-center gap-3">
            {[1, 2, 3, 4, 5].map((st) => (
              <button
                key={st}
                onClick={() => handleStarClick(st)}
                className={`p-2 transition transform hover:scale-130 cursor-pointer ${
                  st <= selectedStarRating ? 'text-amber-400' : 'text-neutral-700'
                }`}
              >
                <Star className={`w-8 h-8 fill-current ${starExplode ? 'animate-bounce' : ''}`} />
              </button>
            ))}
          </div>

          {/* Feature 129: Customer Satisfaction Meter */}
          <div className="p-3 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-between">
            <span className="text-xs font-extrabold text-neutral-300">Customer Satisfaction Score:</span>
            <span className="text-emerald-400 font-mono font-black text-sm">98.4% Happy Users</span>
          </div>
        </div>
      </div>

      {/* FEATURE 124: ANIMATED FAQ ACCORDION */}
      <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 text-white space-y-4 shadow-xl backdrop-blur-md">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Feature 124 - Animated FAQ Accordion</span>
        </div>
        <h3 className="text-lg font-black text-white">Frequently Asked Questions</h3>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl bg-neutral-950 border border-neutral-800 overflow-hidden">
              <button
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                className="w-full p-4 text-left text-xs font-extrabold text-white flex items-center justify-between cursor-pointer hover:bg-neutral-900 transition"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-amber-400 transition transform ${
                    expandedFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {expandedFaq === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-4 pb-4 text-xs text-neutral-400 border-t border-neutral-900 pt-2"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
