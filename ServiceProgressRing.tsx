import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BookingStage } from '../../types';
import { Clock, CheckCircle2, Truck, Wrench, CheckCheck } from 'lucide-react';

interface ServiceProgressRingProps {
  status: BookingStage;
  estimatedArrivalMinutes?: number;
}

const STAGES: BookingStage[] = ['Requested', 'Accepted', 'Travelling', 'Reached', 'Working', 'Completed'];

export const ServiceProgressRing: React.FC<ServiceProgressRingProps> = ({
  status,
  estimatedArrivalMinutes = 15,
}) => {
  const currentIndex = STAGES.indexOf(status);
  const activeIndex = currentIndex === -1 ? 0 : currentIndex;

  // Countdown clock simulation (Feature 52 & 66)
  const [secondsLeft, setSecondsLeft] = useState(estimatedArrivalMinutes * 60);

  useEffect(() => {
    if (status !== 'Travelling' && status !== 'Requested') return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [status]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  return (
    <div className="w-full bg-zinc-950/80 border border-amber-500/30 rounded-2xl p-4 shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
          <h4 className="text-xs font-black text-amber-400 uppercase tracking-wide">
            Service Tracking Progress
          </h4>
        </div>
        {(status === 'Travelling' || status === 'Requested') && (
          <div className="flex items-center gap-1.5 bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-full text-xs font-mono font-bold border border-amber-500/40">
            <Clock className="w-3.5 h-3.5" />
            <span>{status === 'Requested' ? `Response Timer: ${timeStr}` : `Arrives In: ${timeStr}`}</span>
          </div>
        )}
      </div>

      {/* Progress Ring Steps */}
      <div className="grid grid-cols-6 gap-1 relative my-2">
        {STAGES.map((stg, idx) => {
          const isDone = idx <= activeIndex;
          const isCurrent = idx === activeIndex;

          return (
            <div key={stg} className="flex flex-col items-center">
              <motion.div
                initial={false}
                animate={{
                  scale: isCurrent ? 1.15 : 1,
                  backgroundColor: isDone ? '#F59E0B' : '#27272A',
                }}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition shadow-md ${
                  isDone ? 'text-black font-extrabold shadow-[0_0_12px_rgba(245,158,11,0.5)]' : 'text-zinc-500'
                }`}
              >
                {isDone ? idx + 1 : idx + 1}
              </motion.div>
              <span
                className={`text-[9px] sm:text-[10px] mt-1.5 font-bold truncate max-w-[50px] text-center ${
                  isCurrent ? 'text-amber-400 font-extrabold' : isDone ? 'text-zinc-300' : 'text-zinc-600'
                }`}
              >
                {stg}
              </span>
            </div>
          );
        })}
      </div>

      {/* Connecting Bar */}
      <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden mt-1">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${((activeIndex + 1) / STAGES.length) * 100}%` }}
          className="h-full bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-300 shadow-[0_0_10px_rgba(245,158,11,0.8)]"
        />
      </div>
    </div>
  );
};
