import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mic, Volume2, Sparkles, X, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const VoiceSearchModal: React.FC = () => {
  const { isVoiceSearchOpen, setIsVoiceSearchOpen, setSearchQuery, setSelectedCategory } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');

  if (!isVoiceSearchOpen) return null;

  const handleStartMic = () => {
    setIsListening(true);
    setSpokenText('Listening to your voice...');

    setTimeout(() => {
      const sampleQueries = ['Need Plumber in Hyderabad', 'Electrician repair', 'AC Repair technician', 'Carpenter furniture'];
      const chosen = sampleQueries[Math.floor(Math.random() * sampleQueries.length)];
      setSpokenText(`" ${chosen} "`);
      setIsListening(false);

      setTimeout(() => {
        if (chosen.includes('Plumber')) setSelectedCategory('Plumber');
        else if (chosen.includes('Electrician')) setSelectedCategory('Electrician');
        else if (chosen.includes('AC')) setSelectedCategory('AC Repair');
        else if (chosen.includes('Carpenter')) setSelectedCategory('Carpenter');

        setSearchQuery(chosen);
        setIsVoiceSearchOpen(false);
      }, 1200);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-sm bg-neutral-900 border border-amber-500/40 rounded-3xl p-6 text-center shadow-2xl text-white"
      >
        <button
          onClick={() => setIsVoiceSearchOpen(false)}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white"
        >
          ✕
        </button>

        <h3 className="text-lg font-bold text-white mb-1">Voice Assistant Search</h3>
        <p className="text-xs text-neutral-400 mb-6">
          Tap the microphone & speak your home service need.
        </p>

        {/* Pulse Mic Button */}
        <button
          onClick={handleStartMic}
          className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center transition-all cursor-pointer ${
            isListening
              ? 'bg-rose-500 animate-ping border-4 border-white'
              : 'bg-gradient-to-r from-amber-500 to-yellow-500 hover:scale-105 border-4 border-amber-300 shadow-[0_0_30px_#f59e0b]'
          }`}
        >
          <Mic className={`w-10 h-10 ${isListening ? 'text-white' : 'text-black'}`} />
        </button>

        <div className="mt-6 text-sm font-semibold text-amber-300 min-h-[30px]">
          {spokenText || 'Click microphone to speak'}
        </div>
      </motion.div>
    </div>
  );
};
