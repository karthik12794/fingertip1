import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Users, Wrench, DollarSign, AlertCircle, Ban, CheckCircle, Search, TrendingUp, Filter } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { suppliers, banSupplier, unbanSupplier, reports, addNotification, triggerConfetti } = useApp();
  const [searchSupplier, setSearchSupplier] = useState('');

  // Ban Modal state
  const [banTargetId, setBanTargetId] = useState<string | null>(null);
  const [banDurationDays, setBanDurationDays] = useState<number>(7);
  const [banReason, setBanReason] = useState('Violation of service standards');

  // Filter suppliers
  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(searchSupplier.toLowerCase()) ||
      s.category.toLowerCase().includes(searchSupplier.toLowerCase()) ||
      s.city.toLowerCase().includes(searchSupplier.toLowerCase())
  );

  const handleConfirmBan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!banTargetId) return;

    banSupplier(banTargetId, banDurationDays, banReason);
    triggerConfetti();
    setBanTargetId(null);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 text-white space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-neutral-900/90 border border-rose-500/30 p-6 rounded-3xl backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-white">Admin Master Control Panel</h2>
            <p className="text-xs text-neutral-400">System Analytics, Supplier Verification & Report Case Moderator.</p>
          </div>
        </div>
      </div>

      {/* Feature 49: Admin Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 text-xs font-bold mb-1">
            <span>Total Users</span>
            <Users className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-black text-white">1,842</div>
          <div className="text-[10px] text-emerald-400 font-semibold mt-1">+12% this week</div>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 text-xs font-bold mb-1">
            <span>Total Suppliers</span>
            <Wrench className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-black text-white">{suppliers.length}</div>
          <div className="text-[10px] text-blue-400 font-semibold mt-1">100% Verified</div>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 text-xs font-bold mb-1">
            <span>Platform Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black font-mono text-emerald-400">₹48,250</div>
          <div className="text-[10px] text-emerald-400 font-semibold mt-1">₹40 Membership + Commission</div>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 text-xs font-bold mb-1">
            <span>Reports & Cases</span>
            <AlertCircle className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-3xl font-black text-rose-400">{reports.length}</div>
          <div className="text-[10px] text-rose-400 font-semibold mt-1">Under moderation</div>
        </div>
      </div>

      {/* Feature 18: Ban Supplier Management Section */}
      <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-white">Supplier Partner Verification & Ban Control</h3>

          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-amber-400" />
            <input
              type="text"
              value={searchSupplier}
              onChange={(e) => setSearchSupplier(e.target.value)}
              placeholder="Search supplier by name or city..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-3 py-2 text-xs text-white outline-none focus:border-amber-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSuppliers.map((s) => (
            <div key={s.id} className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
              <div className="flex items-center gap-3">
                <img src={s.photoUrl} alt={s.name} className="w-12 h-12 rounded-xl object-cover border border-amber-400" />
                <div>
                  <h4 className="font-bold text-sm text-white">{s.name}</h4>
                  <p className="text-xs text-neutral-400">{s.category} • {s.city}</p>
                </div>
              </div>

              {s.isBanned ? (
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/30 text-[10px] font-bold">
                    Banned ({s.banUntil})
                  </span>
                  <button
                    onClick={() => unbanSupplier(s.id)}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl"
                  >
                    Unban Partner
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setBanTargetId(s.id)}
                  className="w-full py-2 bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/40 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Ban className="w-3.5 h-3.5" />
                  <span>Ban Supplier Partner</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Feature 19: Report Case Resolver */}
      <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 space-y-4">
        <h3 className="text-lg font-bold text-white">Submitted User Complaint Reports</h3>

        {reports.length === 0 ? (
          <div className="py-8 text-center text-neutral-500 text-xs">No active complaint cases submitted.</div>
        ) : (
          <div className="space-y-3">
            {reports.map((rep) => (
              <div key={rep.id} className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-rose-400">{rep.reason}</span>
                    <span className="text-xs text-neutral-400">Against: {rep.supplierName}</span>
                  </div>
                  <p className="text-xs text-neutral-300 mt-1">Reported by: {rep.reporterUserName}</p>
                </div>
                <button
                  onClick={() => setBanTargetId(rep.supplierId)}
                  className="px-3 py-1.5 bg-rose-600 text-white text-xs font-bold rounded-xl"
                >
                  Action & Ban
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* BAN CONFIRMATION MODAL */}
      <AnimatePresence>
        {banTargetId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-neutral-900 border border-rose-500/40 rounded-3xl p-6 shadow-2xl text-white space-y-4"
            >
              <button onClick={() => setBanTargetId(null)} className="absolute top-5 right-5 text-neutral-400 hover:text-white">
                ✕
              </button>

              <h3 className="text-lg font-bold text-rose-400">Ban Supplier Confirmation</h3>

              <form onSubmit={handleConfirmBan} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">Select Ban Duration</label>
                  <select
                    value={banDurationDays}
                    onChange={(e) => setBanDurationDays(parseInt(e.target.value))}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value={7}>7 Days Ban</option>
                    <option value={10}>10 Days Ban</option>
                    <option value={9999}>Lifetime Ban</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">Ban Reason</label>
                  <input
                    type="text"
                    value={banReason}
                    onChange={(e) => setBanReason(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <button type="submit" className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl">
                  Confirm Ban
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
