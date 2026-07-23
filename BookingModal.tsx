import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Clock, MapPin, Tag, CheckCircle2, ShieldCheck, ArrowRight, AlertCircle } from 'lucide-react';
import { SupplierProfile, Booking } from '../../types';
import { useApp } from '../../context/AppContext';
import { INITIAL_COUPONS } from '../../data/mockData';

interface Props {
  isOpen: boolean;
  supplier: SupplierProfile | null;
  isEmergency?: boolean;
  onClose: () => void;
  onSuccessBooking: (booking: Booking) => void;
}

export const BookingModal: React.FC<Props> = ({
  isOpen,
  supplier,
  isEmergency = false,
  onClose,
  onSuccessBooking,
}) => {
  const { createBooking, user, selectedState, selectedCity } = useApp();

  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState<string>('10:30 AM');
  const [address, setAddress] = useState<string>('Flat 402, Lotus Heights, Jubilee Hills, Hyderabad');
  const [problemDesc, setProblemDesc] = useState<string>('');

  // Coupon state
  const [couponInput, setCouponInput] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [couponMsg, setCouponMsg] = useState<string>('');

  if (!isOpen || !supplier) return null;

  const baseAmount = supplier.hourlyRate;
  const finalAmount = Math.max(0, baseAmount - appliedDiscount);

  const handleApplyCoupon = () => {
    setCouponMsg('');
    const coupon = INITIAL_COUPONS.find(
      (c) => c.code.toUpperCase() === couponInput.trim().toUpperCase()
    );

    if (!coupon) {
      setCouponMsg('Invalid Coupon Code');
      return;
    }

    if (baseAmount < coupon.minAmount) {
      setCouponMsg(`Minimum booking amount ₹${coupon.minAmount} required for ${coupon.code}`);
      return;
    }

    let discount = 0;
    if (coupon.discountFlat) {
      discount = coupon.discountFlat;
    } else if (coupon.discountPercentage) {
      discount = Math.round((baseAmount * coupon.discountPercentage) / 100);
    }

    setAppliedDiscount(discount);
    setCouponMsg(`Coupon ${coupon.code} applied! Saved ₹${discount}`);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();

    const newBooking = createBooking({
      userId: user?.id || 'usr-101',
      userName: user?.name || 'Karthik Kandimalla',
      userPhone: user?.phone || '+91 98888 77777',
      supplierId: supplier.id,
      supplierName: supplier.name,
      supplierPhone: supplier.phone,
      supplierCategory: supplier.category,
      supplierPhoto: supplier.photoUrl,
      state: selectedState,
      city: selectedCity,
      bookingDate: date,
      bookingTime: time,
      amount: baseAmount,
      discount: appliedDiscount,
      finalAmount: finalAmount,
      isEmergency,
      userAddress: address,
      problemDescription: problemDesc || `${supplier.category} Service Request`,
    });

    onSuccessBooking(newBooking);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-lg bg-neutral-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(234,179,8,0.2)] text-white max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white"
        >
          ✕
        </button>

        {isEmergency && (
          <div className="mb-4 p-3 rounded-2xl bg-rose-500/20 border border-rose-500/50 text-rose-300 text-xs font-bold flex items-center gap-2 animate-pulse">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <span>EMERGENCY DISPATCH ACTIVE - Priority Arrival Guaranteed!</span>
          </div>
        )}

        {/* Supplier Header */}
        <div className="flex items-center gap-4 pb-4 border-b border-neutral-800 mb-6">
          <img
            src={supplier.photoUrl}
            alt={supplier.name}
            className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-400"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-lg text-white">{supplier.name}</h3>
              {supplier.isVerified && <ShieldCheck className="w-4 h-4 text-blue-400" />}
            </div>
            <p className="text-xs text-neutral-400">
              {supplier.category} • ⭐{supplier.rating} ({supplier.totalReviews} reviews)
            </p>
          </div>
        </div>

        <form onSubmit={handleConfirmBooking} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                Booking Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs focus:border-amber-400 outline-none text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                Preferred Time
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs focus:border-amber-400 outline-none text-white"
              >
                <option>09:00 AM</option>
                <option>10:30 AM</option>
                <option>01:00 PM</option>
                <option>03:30 PM</option>
                <option>06:00 PM</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1">
              Service Address
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs focus:border-amber-400 outline-none text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1">
              Describe Service Requirements (Optional)
            </label>
            <textarea
              rows={2}
              value={problemDesc}
              onChange={(e) => setProblemDesc(e.target.value)}
              placeholder="e.g. Bring extra tools or spare parts..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs focus:border-amber-400 outline-none text-white"
            />
          </div>

          {/* Feature 35: Coupon Code Section */}
          <div className="p-3 bg-neutral-950 rounded-2xl border border-neutral-800 space-y-2">
            <label className="block text-[10px] font-bold text-amber-400 uppercase tracking-wider">
              Apply Coupon Discount
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. SAVE50, WELCOME20"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                className="flex-1 bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-1.5 text-xs text-white uppercase outline-none"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-xl"
              >
                Apply
              </button>
            </div>
            {couponMsg && (
              <p
                className={`text-[11px] font-semibold ${
                  appliedDiscount > 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {couponMsg}
              </p>
            )}
          </div>

          {/* Pricing Breakdown */}
          <div className="p-4 bg-neutral-950/80 rounded-2xl border border-neutral-800 space-y-2 text-xs">
            <div className="flex justify-between text-neutral-400">
              <span>Service Fee ({supplier.category})</span>
              <span>₹{baseAmount}</span>
            </div>
            {appliedDiscount > 0 && (
              <div className="flex justify-between text-emerald-400 font-semibold">
                <span>Coupon Discount</span>
                <span>- ₹{appliedDiscount}</span>
              </div>
            )}
            <div className="pt-2 border-t border-neutral-800 flex justify-between font-bold text-sm text-amber-400">
              <span>Total Payable</span>
              <span>₹{finalAmount}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-extrabold rounded-2xl shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>Confirm Booking (₹{finalAmount})</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
};
