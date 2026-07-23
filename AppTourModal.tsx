import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Sparkles, CheckCircle2, ArrowRight, ArrowLeft, X, ShieldCheck, Zap, Globe, Wrench } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AppTourModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { triggerDynamicIsland, triggerConfetti } = useApp();
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen) return null;

  const tourSteps = [
    {
      title: 'Welcome to FingerTip Home Services 🏠',
      description: 'Find, compare & book 20+ certified home repair partners across Telangana, Andhra Pradesh & Karnataka.',
      icon: Globe,
      highlight: 'Feature 220 - Interactive App Onboarding',
    },
    {
      title: '1-Click Emergency Dispatch ⚡',
      description: 'Need an Electrician or Plumber right now? Tap Emergency Dispatch to send certified partners in 15 mins.',
      icon: Zap,
      highlight: 'Live 15-Min Arrival Guarantee',
    },
    {
      title: '3D Globe & Live CCTV Tracking 📡',
      description: 'Track your service partner moving live on 3D maps & view live CCTV work site security video streams.',
      icon: Compass,
      highlight: 'Real-Time GPS & Security Control',
    },
    {
      title: 'AI Price Estimator & Smart Budget Meter 💰',
      description: 'Calculate fair repair charges before booking and filter suppliers strictly within your custom budget.',
      icon: Wrench,
      highlight: 'Transparent Pricing Guarantee',
    },
  ];

  const stepObj = tourSteps[currentStep];
  const IconComponent = stepObj.icon;

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      triggerConfetti();
      triggerDynamicIsland('App Tour Completed! 🎓', 'You are ready to explore FingerTip Home Services!');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-lg bg-neutral-950 border border-neutral-800 rounded-3xl p-6 shadow-2xl text-white space-y-6"
      >
        {/* Skip Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white transition cursor-pointer text-xs font-bold"
        >
          Skip Tour ✖
        </button>

        {/* Step Indicator Pill */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step {currentStep + 1} of {tourSteps.length} • {stepObj.highlight}</span>
        </div>

        {/* Step Graphic */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-amber-500/20 via-yellow-500/10 to-neutral-900 border border-amber-500/30 text-center flex flex-col items-center justify-center space-y-3">
          <div className="p-4 rounded-2xl bg-amber-500 text-black shadow-lg">
            <IconComponent className="w-10 h-10 text-black" />
          </div>
          <h3 className="text-xl font-black text-white">{stepObj.title}</h3>
          <p className="text-xs text-neutral-300 max-w-xs">{stepObj.description}</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden p-0.5 border border-neutral-800">
          <div
            className="h-full bg-amber-500 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / tourSteps.length) * 100}%` }}
          />
        </div>

        {/* Footer Controls */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <button
            disabled={currentStep === 0}
            onClick={() => setCurrentStep(currentStep - 1)}
            className={`px-4 py-2.5 rounded-2xl border border-neutral-800 text-xs font-bold flex items-center gap-1 transition ${
              currentStep === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-neutral-900 text-neutral-300'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            onClick={handleNext}
            className="px-6 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 cursor-pointer transition"
          >
            <span>{currentStep === tourSteps.length - 1 ? 'Finish Tour 🎉' : 'Next Step'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
