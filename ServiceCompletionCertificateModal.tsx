import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { X, Award, CheckCircle2, ShieldCheck, Printer, Heart } from 'lucide-react';

export const ServiceCompletionCertificateModal: React.FC = () => {
  const { certificateBooking, setCertificateBooking } = useApp();

  if (!certificateBooking) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-zinc-950 border-4 border-amber-500 rounded-3xl p-6 sm:p-8 max-w-xl w-full text-white shadow-[0_0_60px_rgba(245,158,11,0.3)] relative"
      >
        <button
          onClick={() => setCertificateBooking(null)}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1 rounded-full hover:bg-zinc-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Golden Border Outer Frame */}
        <div className="border-2 border-dashed border-amber-400/50 rounded-2xl p-6 text-center relative bg-zinc-900/90">
          <Award className="w-12 h-12 text-amber-400 mx-auto mb-2 animate-bounce" />

          <h1 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 tracking-wider uppercase mb-1">
            Certificate of Service
          </h1>
          <p className="text-xs text-amber-300/80 uppercase font-semibold tracking-widest mb-6">
            FingerTip HomeEase Official Verification
          </p>

          <p className="text-xs text-zinc-300 leading-relaxed mb-4">
            This certifies that the requested home service <strong>({certificateBooking.supplierCategory})</strong> was successfully completed to safety and quality standards for:
          </p>

          <h2 className="text-lg font-extrabold text-white underline decoration-amber-500 decoration-2 mb-4">
            {certificateBooking.userName}
          </h2>

          <div className="bg-zinc-950/80 border border-amber-500/30 rounded-xl p-4 text-left text-xs space-y-2 mb-6">
            <div className="flex justify-between">
              <span className="text-zinc-400">Booking ID:</span>
              <strong className="text-amber-300 font-mono">{certificateBooking.id}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Completed By:</span>
              <strong className="text-zinc-200">{certificateBooking.supplierName}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Date & Location:</span>
              <strong className="text-zinc-200">{certificateBooking.bookingDate}, {certificateBooking.city}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Amount Paid:</span>
              <strong className="text-emerald-400 font-bold">₹{certificateBooking.finalAmount}</strong>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-xs text-amber-400 font-bold mb-6">
            <Heart className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>Thank You For Choosing FingerTip HomeEase!</span>
          </div>

          <button
            onClick={() => window.print()}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition shadow-lg"
          >
            <Printer className="w-4 h-4" />
            PRINT OFFICIAL CERTIFICATE
          </button>
        </div>
      </motion.div>
    </div>
  );
};
