import React, { useState } from 'react';
import { Lightbulb, ChevronRight, Sparkles } from 'lucide-react';

const TIPS = [
  { category: '⚡ Electrical Safety', tip: 'Always turn off the main circuit breaker before replacing high-wattage power sockets.' },
  { category: '🚰 Plumbing Tip', tip: 'Clean your tap aerators every 3 months to prevent mineral buildup and maintain strong water pressure.' },
  { category: '❄️ AC Maintenance', tip: 'Clean your air conditioner mesh filters every fortnight during summer for 20% lower electricity bills.' },
  { category: '🛡️ Home Security', tip: 'Check your CCTV night-vision IR sensors once a month for cobwebs that blur night recording.' },
];

export const DailyTipsWidget: React.FC = () => {
  const [index, setIndex] = useState(0);

  const nextTip = () => {
    setIndex((prev) => (prev + 1) % TIPS.length);
  };

  const current = TIPS[index];

  return (
    <div className="bg-gradient-to-r from-amber-500/10 via-zinc-900 to-zinc-900 border border-amber-500/30 rounded-2xl p-4 my-4 flex items-center gap-3.5 shadow-md">
      <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0">
        <Lightbulb className="w-5 h-5 animate-pulse" />
      </div>
      <div className="flex-1 min-w-0">
        <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-widest block mb-0.5">
          {current.category}
        </span>
        <p className="text-xs text-zinc-300 font-medium leading-snug">
          "{current.tip}"
        </p>
      </div>
      <button
        onClick={nextTip}
        className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-400 transition shrink-0"
        title="Next Safety Tip"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};
