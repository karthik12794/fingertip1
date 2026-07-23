import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Wrench, ShieldAlert, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const RoleSelection: React.FC = () => {
  const { setRole, t } = useApp();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const handleSelect = (targetRole: 'user' | 'supplier' | 'admin') => {
    setSelectedCard(targetRole);
    setTimeout(() => {
      setRole(targetRole);
    }, 600);
  };

  return (
    <div className="relative min-h-screen w-full bg-neutral-950 text-white flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background glow ambient */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full filter blur-[120px] pointer-events-none" />

      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-xl mb-12 space-y-3 z-10"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FingerTip Portal</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
          {t('selectRole')}
        </h1>
        <p className="text-neutral-400 text-sm sm:text-base">
          Choose your account type to proceed to your dedicated dashboard.
        </p>
      </motion.div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl z-10 px-2">
        {/* User Card */}
        <motion.div
          onMouseEnter={() => setHoveredCard('user')}
          onMouseLeave={() => setHoveredCard(null)}
          onClick={() => handleSelect('user')}
          animate={{
            scale: selectedCard === 'user' ? 1.08 : hoveredCard === 'user' ? 1.03 : 1,
            boxShadow:
              hoveredCard === 'user' || selectedCard === 'user'
                ? '0 0 35px rgba(234, 179, 8, 0.4)'
                : '0 0 0px rgba(0,0,0,0)',
          }}
          transition={{ duration: 0.3 }}
          className="relative group p-8 rounded-2xl bg-neutral-900/80 border-2 border-amber-500/20 hover:border-amber-400/80 transition-all cursor-pointer flex flex-col items-center text-center overflow-hidden backdrop-blur-md"
        >
          {selectedCard === 'user' && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-4 right-4 text-amber-400"
            >
              <CheckCircle2 className="w-6 h-6" />
            </motion.div>
          )}

          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-6 group-hover:bg-amber-500/20 group-hover:scale-110 transition-all">
            <User className="w-8 h-8 text-amber-400" />
          </div>

          <h3 className="text-xl font-bold text-white mb-2">{t('userRole')}</h3>
          <p className="text-neutral-400 text-sm leading-relaxed mb-6">
            {t('userDesc')}
          </p>

          <div className="mt-auto inline-flex items-center gap-2 text-xs font-semibold text-amber-400 group-hover:text-amber-300">
            <span>Continue as Customer</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>

        {/* Supplier Card */}
        <motion.div
          onMouseEnter={() => setHoveredCard('supplier')}
          onMouseLeave={() => setHoveredCard(null)}
          onClick={() => handleSelect('supplier')}
          animate={{
            scale: selectedCard === 'supplier' ? 1.08 : hoveredCard === 'supplier' ? 1.03 : 1,
            boxShadow:
              hoveredCard === 'supplier' || selectedCard === 'supplier'
                ? '0 0 35px rgba(59, 130, 246, 0.4)'
                : '0 0 0px rgba(0,0,0,0)',
          }}
          transition={{ duration: 0.3 }}
          className="relative group p-8 rounded-2xl bg-neutral-900/80 border-2 border-blue-500/20 hover:border-blue-400/80 transition-all cursor-pointer flex flex-col items-center text-center overflow-hidden backdrop-blur-md"
        >
          {selectedCard === 'supplier' && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-4 right-4 text-blue-400"
            >
              <CheckCircle2 className="w-6 h-6" />
            </motion.div>
          )}

          <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all">
            <Wrench className="w-8 h-8 text-blue-400" />
          </div>

          <h3 className="text-xl font-bold text-white mb-2">{t('supplierRole')}</h3>
          <p className="text-neutral-400 text-sm leading-relaxed mb-6">
            {t('supplierDesc')}
          </p>

          <div className="mt-auto inline-flex items-center gap-2 text-xs font-semibold text-blue-400 group-hover:text-blue-300">
            <span>Continue as Partner</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>

        {/* Admin Card */}
        <motion.div
          onMouseEnter={() => setHoveredCard('admin')}
          onMouseLeave={() => setHoveredCard(null)}
          onClick={() => handleSelect('admin')}
          animate={{
            scale: selectedCard === 'admin' ? 1.08 : hoveredCard === 'admin' ? 1.03 : 1,
            boxShadow:
              hoveredCard === 'admin' || selectedCard === 'admin'
                ? '0 0 35px rgba(239, 68, 68, 0.4)'
                : '0 0 0px rgba(0,0,0,0)',
          }}
          transition={{ duration: 0.3 }}
          className="relative group p-8 rounded-2xl bg-neutral-900/80 border-2 border-rose-500/20 hover:border-rose-400/80 transition-all cursor-pointer flex flex-col items-center text-center overflow-hidden backdrop-blur-md"
        >
          {selectedCard === 'admin' && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-4 right-4 text-rose-400"
            >
              <CheckCircle2 className="w-6 h-6" />
            </motion.div>
          )}

          <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mb-6 group-hover:bg-rose-500/20 group-hover:scale-110 transition-all">
            <ShieldAlert className="w-8 h-8 text-rose-400" />
          </div>

          <h3 className="text-xl font-bold text-white mb-2">{t('adminRole')}</h3>
          <p className="text-neutral-400 text-sm leading-relaxed mb-6">
            {t('adminDesc')}
          </p>

          <div className="mt-auto inline-flex items-center gap-2 text-xs font-semibold text-rose-400 group-hover:text-rose-300">
            <span>Admin Control Panel</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
