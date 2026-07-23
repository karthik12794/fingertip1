import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { Bell, CheckCircle, Sparkles, AlertTriangle } from 'lucide-react';

export const DynamicIsland: React.FC = () => {
  const { dynamicIslandNotice } = useApp();

  return (
    <AnimatePresence>
      {dynamicIslandNotice && (
        <div className="fixed top-3 left-1/2 -translate-x-1/2 z-[100] pointer-events-none">
          <motion.div
            initial={{ y: -60, scale: 0.8, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -60, scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="pointer-events-auto bg-black/90 dark:bg-zinc-950/95 border border-amber-500/40 text-white shadow-[0_10px_30px_rgba(245,158,11,0.25)] backdrop-blur-xl rounded-full px-5 py-2.5 flex items-center gap-3.5 max-w-md min-w-[280px]"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-black font-bold text-sm shadow-md shrink-0 animate-pulse">
              {dynamicIslandNotice.icon || '✨'}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-amber-400 tracking-wide uppercase truncate">
                {dynamicIslandNotice.title}
              </h4>
              <p className="text-xs text-zinc-200 truncate font-medium">
                {dynamicIslandNotice.message}
              </p>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
