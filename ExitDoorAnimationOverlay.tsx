import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext';

export const ExitDoorAnimationOverlay: React.FC = () => {
  const { isExitAnimationActive } = useApp();

  return (
    <AnimatePresence>
      {isExitAnimationActive && (
        <div className="fixed inset-0 z-[200] pointer-events-none flex">
          {/* Left Door */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="w-1/2 h-full bg-zinc-950 border-r-2 border-amber-500 shadow-2xl flex items-center justify-end pr-8"
          >
            <div className="text-4xl text-amber-400 font-black">FINGER</div>
          </motion.div>

          {/* Right Door */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="w-1/2 h-full bg-zinc-950 border-l-2 border-amber-500 shadow-2xl flex items-center justify-start pl-8"
          >
            <div className="text-4xl text-yellow-300 font-black">TIP</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
