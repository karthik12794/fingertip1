import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  MessageSquare,
  Calendar,
  AlertTriangle,
  Heart,
  Star,
  CheckCircle,
  ShieldCheck,
  Send,
  X,
  Sparkles,
  MapPin,
  Clock,
  DollarSign,
  AlertCircle,
} from 'lucide-react';
import { SupplierProfile } from '../../types';
import { useApp } from '../../context/AppContext';

interface Props {
  supplier: SupplierProfile;
  onBookNow: (supplier: SupplierProfile) => void;
}

export const SupplierCard: React.FC<Props> = ({ supplier, onBookNow }) => {
  const {
    favorites,
    toggleFavorite,
    addNotification,
    addReport,
    addRecentlyViewed,
    user,
    triggerConfetti,
  } = useApp();

  const isFav = favorites.includes(supplier.id);

  // Modals state inside card
  const [showCallModal, setShowCallModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  // Message state
  const [problemDesc, setProblemDesc] = useState('');
  const [offerAmount, setOfferAmount] = useState(supplier.hourlyRate.toString());

  // Report state
  const [reportReason, setReportReason] = useState<'Verbal Abuse' | 'Late Service' | 'Fraud' | 'Extra Money' | 'Other'>('Late Service');
  const [reportDetails, setReportDetails] = useState('');

  // Call simulation timer
  const [callTimer, setCallTimer] = useState(0);
  const [isCalling, setIsCalling] = useState(false);

  const handleStartCall = () => {
    setIsCalling(true);
    const interval = setInterval(() => {
      setCallTimer((prev) => prev + 1);
    }, 1000);
    setTimeout(() => {
      clearInterval(interval);
      setIsCalling(false);
      setCallTimer(0);
    }, 8000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problemDesc) return;

    addNotification({
      title: 'Message Sent To Supplier 💬',
      message: `Your problem description & offer of ₹${offerAmount} sent to ${supplier.name}.`,
      type: 'system',
    });

    setShowMessageModal(false);
    setProblemDesc('');
    triggerConfetti();
  };

  const handleSendReport = (e: React.FormEvent) => {
    e.preventDefault();
    addReport({
      reporterUserId: user?.id || 'usr-101',
      reporterUserName: user?.name || 'Karthik',
      supplierId: supplier.id,
      supplierName: supplier.name,
      reason: reportReason,
      details: reportDetails,
    });

    addNotification({
      title: 'Report Submitted To Admin 🛡️',
      message: `Complaint regarding ${supplier.name} sent to Admin moderation. Case ID #${Math.floor(1000 + Math.random() * 9000)}.`,
      type: 'system',
    });

    setShowReportModal(false);
    setReportDetails('');
  };

  const handleCardClick = () => {
    addRecentlyViewed(supplier);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={handleCardClick}
      className="relative rounded-3xl bg-neutral-900/90 border border-neutral-800 hover:border-amber-500/50 p-5 shadow-xl transition-all duration-300 text-white flex flex-col justify-between backdrop-blur-md"
    >
      {/* Top Banner & Favorite Toggle */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-md">
            <img
              src={supplier.photoUrl}
              alt={supplier.name}
              className="w-full h-full object-cover"
            />
            {supplier.status === 'Available' && (
              <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-black" />
            )}
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-base text-white hover:text-amber-300 transition-colors">
                {supplier.name}
              </h3>
              {supplier.isVerified && (
                <div title="Verified Supplier" className="text-blue-400">
                  <ShieldCheck className="w-4 h-4 fill-blue-500/20" />
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-neutral-400 mt-0.5">
              <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 font-semibold border border-amber-500/20">
                {supplier.category}
              </span>
              <span>• {supplier.age} Yrs</span>
              <span>• {supplier.experienceYears} Yrs Exp</span>
            </div>

            <div className="flex items-center gap-2 mt-1.5 text-xs">
              <div className="flex items-center text-yellow-400 font-bold gap-1">
                <Star className="w-3.5 h-3.5 fill-yellow-400" />
                <span>{supplier.rating}</span>
                <span className="text-neutral-500 text-[10px]">({supplier.totalReviews})</span>
              </div>
              <span className="text-neutral-600">•</span>
              <span className="text-amber-400 font-bold font-mono">₹{supplier.hourlyRate}/hr</span>
            </div>
          </div>
        </div>

        {/* Wishlist / Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(supplier.id);
            if (!isFav) triggerConfetti();
          }}
          className={`p-2.5 rounded-2xl border transition-all cursor-pointer ${
            isFav
              ? 'bg-rose-500/20 border-rose-500 text-rose-500 shadow-lg shadow-rose-500/20'
              : 'bg-neutral-800/80 border-neutral-700 text-neutral-400 hover:text-rose-400'
          }`}
        >
          <Heart className={`w-5 h-5 ${isFav ? 'fill-rose-500' : ''}`} />
        </button>
      </div>

      {/* Badges Bar */}
      {supplier.badges && supplier.badges.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {supplier.badges.map((b, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-full bg-neutral-950 text-[10px] text-amber-300 border border-neutral-800 font-medium flex items-center gap-1"
            >
              <Sparkles className="w-2.5 h-2.5 text-amber-400" />
              {b}
            </span>
          ))}
        </div>
      )}

      {/* Address & Distance */}
      <div className="flex items-center justify-between text-xs text-neutral-400 pb-4 border-b border-neutral-800/80 mb-4">
        <div className="flex items-center gap-1 truncate max-w-[200px]">
          <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="truncate">{supplier.address}</span>
        </div>
        <span className="text-amber-400 font-semibold shrink-0">
          {supplier.distanceKm || 1.2} km away
        </span>
      </div>

      {/* Action Buttons Grid */}
      <div className="grid grid-cols-5 gap-2">
        {/* Call Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowCallModal(true);
            handleStartCall();
          }}
          className="flex flex-col items-center justify-center p-2 rounded-xl bg-neutral-800 hover:bg-emerald-500/20 hover:border-emerald-500 border border-neutral-700 text-emerald-400 text-[10px] font-bold transition-all cursor-pointer"
        >
          <Phone className="w-4 h-4 mb-1" />
          <span>Call</span>
        </button>

        {/* Request Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onBookNow(supplier);
          }}
          className="flex flex-col items-center justify-center p-2 rounded-xl bg-neutral-800 hover:bg-amber-500/20 hover:border-amber-500 border border-neutral-700 text-amber-400 text-[10px] font-bold transition-all cursor-pointer"
        >
          <Calendar className="w-4 h-4 mb-1" />
          <span>Request</span>
        </button>

        {/* Message Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowMessageModal(true);
          }}
          className="flex flex-col items-center justify-center p-2 rounded-xl bg-neutral-800 hover:bg-blue-500/20 hover:border-blue-500 border border-neutral-700 text-blue-400 text-[10px] font-bold transition-all cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 mb-1" />
          <span>Message</span>
        </button>

        {/* Direct Book Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onBookNow(supplier);
          }}
          className="col-span-1 flex flex-col items-center justify-center p-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black text-[10px] font-extrabold shadow-md transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4 mb-1" />
          <span>Book</span>
        </button>

        {/* Report Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowReportModal(true);
          }}
          className="flex flex-col items-center justify-center p-2 rounded-xl bg-neutral-800 hover:bg-rose-500/20 hover:border-rose-500 border border-neutral-700 text-rose-400 text-[10px] font-bold transition-all cursor-pointer"
        >
          <AlertTriangle className="w-4 h-4 mb-1" />
          <span>Report</span>
        </button>
      </div>

      {/* CALL DIALER MODAL */}
      <AnimatePresence>
        {showCallModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm bg-neutral-900 border border-emerald-500/40 rounded-3xl p-6 text-center shadow-2xl text-white"
            >
              <div className="w-20 h-20 rounded-full mx-auto overflow-hidden border-2 border-emerald-400 mb-3 animate-pulse">
                <img src={supplier.photoUrl} alt={supplier.name} className="w-full h-full object-cover" />
              </div>

              <h4 className="text-lg font-bold">{supplier.name}</h4>
              <p className="text-xs text-neutral-400 font-mono">{supplier.phone}</p>

              <div className="my-6">
                {isCalling ? (
                  <div className="space-y-2">
                    <div className="text-emerald-400 font-bold text-sm flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4 animate-bounce text-emerald-400" />
                      <span>In Call... {callTimer}s</span>
                    </div>
                    <p className="text-[10px] text-neutral-400">Connected to Partner Line</p>
                  </div>
                ) : (
                  <div className="text-xs text-neutral-400">Call Ended</div>
                )}
              </div>

              <button
                onClick={() => setShowCallModal(false)}
                className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs transition-colors"
              >
                End Call
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MESSAGE POPUP MODAL */}
      <AnimatePresence>
        {showMessageModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-neutral-900 border border-blue-500/40 rounded-3xl p-6 shadow-2xl text-white"
            >
              <button
                onClick={() => setShowMessageModal(false)}
                className="absolute top-5 right-5 text-neutral-400 hover:text-white"
              >
                ✕
              </button>

              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-neutral-800">
                <img
                  src={supplier.photoUrl}
                  alt={supplier.name}
                  className="w-10 h-10 rounded-xl object-cover border border-blue-400"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">Message {supplier.name}</h4>
                  <p className="text-xs text-neutral-400">{supplier.category} Service</p>
                </div>
              </div>

              <form onSubmit={handleSendMessage} className="space-y-4">
                {/* Section 1: Describe Problem */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">
                    Section 1: Describe Problem
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={problemDesc}
                    onChange={(e) => setProblemDesc(e.target.value)}
                    placeholder="Describe what needs repair or servicing..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs focus:border-blue-400 outline-none text-white"
                  />
                </div>

                {/* Section 2: Offer Amount */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">
                    Section 2: Offer Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={offerAmount}
                    onChange={(e) => setOfferAmount(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-sm focus:border-blue-400 outline-none text-white font-mono"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowMessageModal(false)}
                    className="flex-1 py-2.5 bg-neutral-800 text-neutral-300 rounded-xl text-xs font-semibold hover:bg-neutral-700"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-blue-500 hover:bg-blue-400 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* REPORT POPUP MODAL */}
      <AnimatePresence>
        {showReportModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-neutral-900 border border-rose-500/40 rounded-3xl p-6 shadow-2xl text-white"
            >
              <button
                onClick={() => setShowReportModal(false)}
                className="absolute top-5 right-5 text-neutral-400 hover:text-white"
              >
                ✕
              </button>

              <div className="flex items-center gap-2 mb-4 text-rose-400">
                <AlertCircle className="w-5 h-5" />
                <h4 className="text-base font-bold text-white">Report {supplier.name}</h4>
              </div>

              <form onSubmit={handleSendReport} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">
                    Select Incident Reason
                  </label>
                  <select
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs focus:border-rose-400 outline-none text-white"
                  >
                    <option value="Verbal Abuse">Verbal Abuse</option>
                    <option value="Late Service">Late Service</option>
                    <option value="Fraud">Fraud</option>
                    <option value="Extra Money">Extra Money Demanded</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {reportReason === 'Other' && (
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">
                      Describe Issue Details
                    </label>
                    <textarea
                      rows={3}
                      value={reportDetails}
                      onChange={(e) => setReportDetails(e.target.value)}
                      placeholder="Specify complaint details for Admin review..."
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs focus:border-rose-400 outline-none text-white"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs transition-colors"
                >
                  Submit Complaint To Admin
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
