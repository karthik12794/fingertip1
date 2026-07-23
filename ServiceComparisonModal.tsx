import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { X, Star, ShieldCheck, Clock, MapPin, Award, Check } from 'lucide-react';

export const ServiceComparisonModal: React.FC = () => {
  const {
    isComparisonOpen,
    setIsComparisonOpen,
    comparedSuppliers,
    toggleCompareSupplier,
    clearCompare,
    setActiveSupplier,
  } = useApp();

  if (!isComparisonOpen) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-zinc-900 border border-zinc-800 dark:border-amber-500/30 rounded-3xl p-6 max-w-4xl w-full text-white shadow-2xl relative max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={() => setIsComparisonOpen(false)}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-full hover:bg-zinc-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-between mb-6 pr-8">
          <div>
            <h2 className="text-xl font-bold text-amber-400 flex items-center gap-2">
              ⚖️ Compare Service Partners
            </h2>
            <p className="text-xs text-zinc-400">
              Side-by-side analysis of up to 3 selected service suppliers.
            </p>
          </div>
          {comparedSuppliers.length > 0 && (
            <button
              onClick={clearCompare}
              className="text-xs text-red-400 hover:underline font-semibold"
            >
              Clear Comparison
            </button>
          )}
        </div>

        {comparedSuppliers.length === 0 ? (
          <div className="text-center py-12 text-zinc-500">
            <p className="text-sm">No suppliers selected for comparison yet.</p>
            <p className="text-xs text-zinc-600 mt-1">
              Click "Compare ⚖️" on any supplier card to compare ratings, price, level & response time!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {comparedSuppliers.map((sup) => (
              <div
                key={sup.id}
                className="bg-zinc-950/80 border border-zinc-800 rounded-2xl p-5 relative flex flex-col justify-between"
              >
                <button
                  onClick={() => toggleCompareSupplier(sup)}
                  className="absolute top-3 right-3 text-zinc-500 hover:text-red-400 p-1"
                  title="Remove from comparison"
                >
                  <X className="w-4 h-4" />
                </button>

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={sup.photoUrl}
                      alt={sup.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-amber-400/40"
                    />
                    <div>
                      <h3 className="font-bold text-sm text-white">{sup.name}</h3>
                      <p className="text-xs text-amber-400 font-semibold">{sup.category}</p>
                      <span className="inline-block mt-1 text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded-full">
                        {sup.level || 'Professional'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs border-t border-zinc-800/80 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Hourly Rate</span>
                      <strong className="text-amber-400 text-sm font-bold">₹{sup.hourlyRate}/hr</strong>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Rating</span>
                      <span className="flex items-center gap-1 font-bold text-yellow-400">
                        <Star className="w-3.5 h-3.5 fill-yellow-400" />
                        {sup.rating} ({sup.totalReviews})
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Status</span>
                      <span
                        className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                          sup.status === 'Available'
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : sup.status === 'Busy'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {sup.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Response Time</span>
                      <span className="flex items-center gap-1 text-zinc-300">
                        <Clock className="w-3 h-3 text-amber-400" />
                        ~{sup.responseTimeMinutes || 5} Mins
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Distance</span>
                      <span className="flex items-center gap-1 text-zinc-300">
                        <MapPin className="w-3 h-3 text-blue-400" />
                        {sup.distanceKm} km
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Experience</span>
                      <strong className="text-zinc-200">{sup.experienceYears} Years</strong>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Admin Verified</span>
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    </div>

                    <div className="pt-2">
                      <span className="text-zinc-400 block mb-1">Badges</span>
                      <div className="flex flex-wrap gap-1">
                        {sup.badges?.map((b, i) => (
                          <span
                            key={i}
                            className="bg-zinc-800 text-zinc-300 text-[10px] px-2 py-0.5 rounded-md"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveSupplier(sup);
                    setIsComparisonOpen(false);
                  }}
                  disabled={sup.status !== 'Available'}
                  className="mt-6 w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-bold text-xs uppercase tracking-wider hover:brightness-110 transition disabled:opacity-50"
                >
                  {sup.status === 'Available' ? 'BOOK THIS PARTNER' : 'UNAVAILABLE'}
                </button>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};
