import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Wrench, CheckCircle2, Clock, XCircle, DollarSign, Star, TrendingUp, Navigation, ShieldCheck, Power } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BookingStage } from '../../types';

export const SupplierDashboard: React.FC = () => {
  const { bookings, updateBookingStatus, triggerConfetti, addNotification } = useApp();
  const [availability, setAvailability] = useState<'Available' | 'Busy' | 'Offline'>('Available');

  // Supplier Metrics
  const completedJobs = bookings.filter((b) => b.status === 'Completed').length;
  const totalEarnings = bookings
    .filter((b) => b.status === 'Completed')
    .reduce((sum, b) => sum + b.finalAmount, 0);

  const handleAdvanceStatus = (bookingId: string, currentStatus: BookingStage) => {
    let nextStage: BookingStage = 'Accepted';
    if (currentStatus === 'Requested') nextStage = 'Accepted';
    else if (currentStatus === 'Accepted') nextStage = 'Travelling';
    else if (currentStatus === 'Travelling') nextStage = 'Reached';
    else if (currentStatus === 'Reached') nextStage = 'Working';
    else if (currentStatus === 'Working') nextStage = 'Completed';

    updateBookingStatus(bookingId, nextStage);
    triggerConfetti();

    addNotification({
      title: `Job Status: ${nextStage} 🚚`,
      message: `Booking #${bookingId} updated to ${nextStage}.`,
      type: 'system',
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 text-white space-y-8">
      {/* Header & Availability Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-neutral-900/90 border border-neutral-800 p-6 rounded-3xl backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/20 border border-blue-500/50 flex items-center justify-center text-blue-400">
            <Wrench className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-white">Partner Dashboard</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 text-xs font-bold">
                ✔ Verified Partner
              </span>
            </div>
            <p className="text-xs text-neutral-400">Manage incoming service bookings and job status.</p>
          </div>
        </div>

        {/* Feature 38: Availability Status Switcher */}
        <div className="flex items-center gap-3 bg-neutral-950 px-4 py-2 rounded-2xl border border-neutral-800">
          <Power className="w-4 h-4 text-blue-400" />
          <span className="text-xs text-neutral-400 font-bold">Status:</span>
          {(['Available', 'Busy', 'Offline'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setAvailability(st)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                availability === st
                  ? st === 'Available'
                    ? 'bg-emerald-500 text-black shadow-md'
                    : st === 'Busy'
                    ? 'bg-amber-500 text-black'
                    : 'bg-rose-600 text-white'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Feature 48: Performance Dashboard Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
          <div className="text-xs text-neutral-400 font-bold mb-1">Total Jobs</div>
          <div className="text-3xl font-black text-white">{bookings.length}</div>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
          <div className="text-xs text-neutral-400 font-bold mb-1">Completed Jobs</div>
          <div className="text-3xl font-black text-emerald-400">{completedJobs}</div>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
          <div className="text-xs text-neutral-400 font-bold mb-1">Total Earnings</div>
          <div className="text-3xl font-black font-mono text-amber-400">₹{totalEarnings}</div>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
          <div className="text-xs text-neutral-400 font-bold mb-1">Average Rating</div>
          <div className="text-3xl font-black text-yellow-400 flex items-center gap-1">
            <Star className="w-6 h-6 fill-yellow-400" />
            <span>4.9</span>
          </div>
        </div>
      </div>

      {/* Incoming Job Requests & Journey Timeline Simulator */}
      <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 space-y-4">
        <h3 className="text-lg font-bold text-white">Active Service Job Requests</h3>

        <div className="space-y-4">
          {bookings.map((bk) => (
            <div
              key={bk.id}
              className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-base text-white">{bk.userName}</span>
                  <span className="text-xs text-amber-400 font-mono font-bold">#{bk.id}</span>
                </div>
                <p className="text-xs text-neutral-400 mt-1">
                  {bk.supplierCategory} • {bk.userAddress || bk.city}
                </p>
                <p className="text-xs text-neutral-300 mt-1 italic">"{bk.problemDescription}"</p>
                <p className="text-xs font-bold text-amber-400 mt-2">Earn Amount: ₹{bk.finalAmount}</p>
              </div>

              {/* Status Timeline Advancement */}
              <div className="flex flex-col items-end gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold">
                  Status: {bk.status}
                </span>

                {bk.status !== 'Completed' && bk.status !== 'Cancelled' && (
                  <button
                    onClick={() => handleAdvanceStatus(bk.id, bk.status)}
                    className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white font-extrabold text-xs rounded-xl shadow-md cursor-pointer"
                  >
                    Advance to:{' '}
                    {bk.status === 'Requested'
                      ? 'Accept Request'
                      : bk.status === 'Accepted'
                      ? 'Start Journey'
                      : bk.status === 'Travelling'
                      ? 'Reached Destination'
                      : bk.status === 'Reached'
                      ? 'Start Work'
                      : 'Mark Work Completed'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
