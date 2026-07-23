import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Star, CheckCircle, UserPlus } from 'lucide-react';

const ACTIVITIES = [
  { text: 'Rajesh accepted a Plumber request in Jubilee Hills', icon: CheckCircle, color: 'text-emerald-400' },
  { text: 'New Customer joined from Vijayawada', icon: UserPlus, color: 'text-blue-400' },
  { text: 'Anita completed a Beautician booking (5.0 ★)', icon: Star, color: 'text-amber-400' },
  { text: 'Suresh is travelling to Madhapur for Electrician repair', icon: CheckCircle, color: 'text-emerald-400' },
  { text: 'Priya booked a Cook service in Gachibowli', icon: MessageSquare, color: 'text-purple-400' },
];

export const FakeLiveActivityTicker: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % ACTIVITIES.length);
        setVisible(true);
      }, 500);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const current = ACTIVITIES[index];
  const IconComp = current.icon;

  return (
    <div className="fixed bottom-4 left-4 z-40 hidden sm:block pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, x: -30, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -30, scale: 0.9 }}
            className="pointer-events-auto bg-zinc-950/90 border border-zinc-800 dark:border-amber-500/30 text-white rounded-2xl px-3.5 py-2 flex items-center gap-2.5 shadow-xl backdrop-blur-md max-w-xs"
          >
            <div className={`p-1.5 rounded-xl bg-zinc-900 border border-zinc-800 ${current.color}`}>
              <IconComp className="w-4 h-4" />
            </div>
            <p className="text-xs text-zinc-300 font-medium leading-snug">
              {current.text}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
