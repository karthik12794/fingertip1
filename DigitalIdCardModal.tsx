import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { X, ShieldCheck, Award, QrCode, Printer, CheckCircle } from 'lucide-react';

export const DigitalIdCardModal: React.FC = () => {
  const { digitalIdSupplier, setDigitalIdSupplier } = useApp();

  if (!digitalIdSupplier) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0, rotateY: 90 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        exit={{ scale: 0.8, opacity: 0, rotateY: -90 }}
        transition={{ type: 'spring', damping: 20 }}
        className="bg-zinc-950 border border-amber-500/50 rounded-3xl p-6 max-w-md w-full text-white shadow-[0_0_50px_rgba(245,158,11,0.3)] relative overflow-hidden"
      >
        <button
          onClick={() => setDigitalIdSupplier(null)}
          className="absolute top-4 right-4 z-20 text-zinc-400 hover:text-white p-1 rounded-full hover:bg-zinc-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Holographic background sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-yellow-400/5 to-purple-500/10 pointer-events-none" />

        <div className="text-center mb-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            Official Partner Digital ID
          </div>
          <h2 className="text-xl font-black text-white tracking-wide uppercase">
            FingerTip Verified Partner
          </h2>
        </div>

        {/* Digital ID Card Box */}
        <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 border-2 border-amber-500/40 rounded-2xl p-5 shadow-2xl relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <img
              src={digitalIdSupplier.photoUrl}
              alt={digitalIdSupplier.name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-400 shadow-md shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-extrabold text-base text-white truncate">{digitalIdSupplier.name}</h3>
              <p className="text-xs font-bold text-amber-400 uppercase">{digitalIdSupplier.category}</p>
              <div className="mt-1 text-[11px] text-zinc-300 flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-yellow-400" />
                <span>Level: <strong>{digitalIdSupplier.level || 'Master'}</strong></span>
              </div>
              <div className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 mt-0.5">
                <CheckCircle className="w-3 h-3" />
                Govt & Admin Verified
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs border-y border-zinc-800 py-3 my-3">
            <div>
              <span className="text-zinc-500 block text-[10px]">DIGITAL ID NO</span>
              <strong className="text-amber-300 font-mono">{digitalIdSupplier.digitalIdNumber || 'FT-88941'}</strong>
            </div>
            <div>
              <span className="text-zinc-500 block text-[10px]">EXPERIENCE</span>
              <strong className="text-zinc-200">{digitalIdSupplier.experienceYears} Years Certified</strong>
            </div>
            <div>
              <span className="text-zinc-500 block text-[10px]">PHONE</span>
              <strong className="text-zinc-200">{digitalIdSupplier.phone}</strong>
            </div>
            <div>
              <span className="text-zinc-500 block text-[10px]">RATING</span>
              <strong className="text-yellow-400 font-bold">★ {digitalIdSupplier.rating} / 5.0</strong>
            </div>
          </div>

          {/* QR Code section */}
          <div className="flex items-center justify-between bg-zinc-950 p-3 rounded-xl border border-zinc-800">
            <div>
              <p className="text-[10px] text-zinc-400 uppercase font-bold">Scan to Verify Credentials</p>
              <p className="text-[9px] text-zinc-500">Authorized FingerTip Badge</p>
            </div>
            <div className="bg-white p-1.5 rounded-lg">
              <QrCode className="w-10 h-10 text-black" />
            </div>
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="mt-5 w-full py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-400 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
        >
          <Printer className="w-4 h-4" />
          PRINT / SAVE DIGITAL BADGE
        </button>
      </motion.div>
    </div>
  );
};
