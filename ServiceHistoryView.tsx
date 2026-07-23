import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, CheckCircle2, XCircle, Star, Download, Sparkles, FileText, Calendar, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Booking } from '../../types';

export const ServiceHistoryView: React.FC = () => {
  const { bookings, updateBookingStatus, triggerConfetti, addNotification } = useApp();
  const [activeTab, setActiveTab] = useState<'All' | 'Completed' | 'Pending' | 'Cancelled'>('All');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // Rating modal state
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [ratingStars, setRatingStars] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const filteredBookings = bookings.filter((b) => {
    if (activeTab === 'Completed') return b.status === 'Completed';
    if (activeTab === 'Cancelled') return b.status === 'Cancelled';
    if (activeTab === 'Pending') return b.status !== 'Completed' && b.status !== 'Cancelled';
    return true;
  });

  const handleDownloadInvoice = (booking: Booking) => {
    const invoiceHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>FingerTip Invoice #${booking.id}</title>
          <style>
            body { font-family: 'Segoe UI', sans-serif; padding: 40px; background: #fff; color: #111; }
            .header { display: flex; justify-content: space-between; border-bottom: 3px solid #f59e0b; padding-bottom: 20px; }
            .logo { font-size: 28px; font-weight: 900; color: #d97706; }
            .title { font-size: 20px; font-weight: 700; color: #555; }
            .info-table { width: 100%; border-collapse: collapse; margin-top: 30px; }
            .info-table th, .info-table td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            .info-table th { background: #fff8e1; color: #b45309; }
            .total { margin-top: 20px; text-align: right; font-size: 20px; font-weight: 800; color: #d97706; }
            .footer { margin-top: 50px; text-align: center; color: #888; font-size: 12px; border-top: 1px solid #eee; padding-top: 20px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="logo">FingerTip Home Services</div>
              <div>A Smart Way to Book Trusted Home Services</div>
            </div>
            <div>
              <div class="title">OFFICIAL INVOICE</div>
              <div>Booking ID: <strong>#${booking.id}</strong></div>
              <div>Date: ${booking.bookingDate}</div>
            </div>
          </div>

          <table class="info-table">
            <tr><th>Customer Name</th><td>${booking.userName}</td></tr>
            <tr><th>Service Provider</th><td>${booking.supplierName} (${booking.supplierCategory})</td></tr>
            <tr><th>Address</th><td>${booking.userAddress || 'Hyderabad'}</td></tr>
            <tr><th>Service Status</th><td>${booking.status}</td></tr>
          </table>

          <table class="info-table" style="margin-top: 20px;">
            <thead>
              <tr>
                <th>Description</th>
                <th>Base Amount</th>
                <th>Discount</th>
                <th>GST (18%)</th>
                <th>Total Paid</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>${booking.supplierCategory} Repair & Service</td>
                <td>₹${booking.amount}</td>
                <td>-₹${booking.discount}</td>
                <td>₹${Math.round((booking.finalAmount * 0.18))}</td>
                <td><strong>₹${booking.finalAmount}</strong></td>
              </tr>
            </tbody>
          </table>

          <div class="total">Grand Total Paid: ₹${booking.finalAmount}</div>

          <div class="footer">
            <p>Thank you for choosing FingerTip Home Services!</p>
            <p>Support Hotline: +91 1800 248 7321 | Web: www.fingertip.com</p>
          </div>
        </body>
      </html>
    `;

    const blob = new Blob([invoiceHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `FingerTip_Invoice_${booking.id}.html`;
    link.click();

    addNotification({
      title: 'Invoice Downloaded 📄',
      message: `Invoice file FingerTip_Invoice_${booking.id}.html downloaded.`,
      type: 'system',
    });
  };

  const handleSubmitRating = () => {
    if (selectedBooking) {
      selectedBooking.ratingGiven = ratingStars;
      selectedBooking.reviewGiven = reviewText;
      triggerConfetti();
      addNotification({
        title: 'Rating Submitted ⭐',
        message: `Thank you for rating ${selectedBooking.supplierName} ${ratingStars} Stars!`,
        type: 'system',
      });
      setShowRatingModal(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 text-white p-2">
      {/* Top Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-neutral-900/90 border border-neutral-800 p-6 rounded-3xl backdrop-blur-md">
        <div>
          <h2 className="text-2xl font-bold text-white">Service History</h2>
          <p className="text-xs text-neutral-400">Track all past and active home service bookings.</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex bg-neutral-950 p-1 rounded-2xl border border-neutral-800">
          {(['All', 'Completed', 'Pending', 'Cancelled'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Booking List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-neutral-900/50 border border-neutral-800 text-neutral-400 text-sm">
            No bookings found in this section.
          </div>
        ) : (
          filteredBookings.map((bk) => (
            <motion.div
              key={bk.id}
              whileHover={{ y: -2 }}
              className="p-5 rounded-3xl bg-neutral-900/90 border border-neutral-800 hover:border-amber-500/40 shadow-xl flex flex-wrap items-center justify-between gap-4 backdrop-blur-md"
            >
              <div className="flex items-center gap-4">
                <img
                  src={bk.supplierPhoto}
                  alt={bk.supplierName}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-500/40"
                />

                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-base text-white">{bk.supplierName}</h4>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-bold">
                      #{bk.id}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-400 mt-1">
                    {bk.supplierCategory} • {bk.bookingDate} at {bk.bookingTime}
                  </p>

                  <div className="flex items-center gap-2 mt-2 text-xs">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        bk.status === 'Completed'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : bk.status === 'Cancelled'
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/30 animate-pulse'
                      }`}
                    >
                      {bk.status}
                    </span>
                    <span className="text-neutral-500">•</span>
                    <span className="font-bold font-mono text-amber-400">₹{bk.finalAmount}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                {bk.status === 'Completed' && (
                  <>
                    {!bk.ratingGiven ? (
                      <button
                        onClick={() => {
                          setSelectedBooking(bk);
                          setShowRatingModal(true);
                        }}
                        className="px-4 py-2 rounded-xl bg-amber-500/20 text-amber-400 hover:bg-amber-500 hover:text-black border border-amber-500/40 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Star className="w-4 h-4 fill-amber-400" />
                        <span>Rate Service</span>
                      </button>
                    ) : (
                      <div className="text-xs text-yellow-400 font-bold flex items-center gap-1 bg-neutral-950 px-3 py-1.5 rounded-xl border border-neutral-800">
                        <span>You Rated:</span>
                        <span>⭐{bk.ratingGiven} Stars</span>
                      </div>
                    )}

                    <button
                      onClick={() => handleDownloadInvoice(bk)}
                      className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold border border-neutral-700 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-amber-400" />
                      <span>Download Invoice</span>
                    </button>
                  </>
                )}

                {bk.status !== 'Completed' && bk.status !== 'Cancelled' && (
                  <button
                    onClick={() => {
                      updateBookingStatus(bk.id, 'Cancelled');
                      addNotification({
                        title: 'Booking Cancelled',
                        message: `Booking #${bk.id} has been cancelled.`,
                        type: 'system',
                      });
                    }}
                    className="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/30 text-xs font-bold transition-all cursor-pointer"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* RATING MODAL (Feature 16) */}
      <AnimatePresence>
        {showRatingModal && selectedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-neutral-900 border border-amber-500/40 rounded-3xl p-6 text-center shadow-2xl text-white"
            >
              <div className="w-16 h-16 rounded-2xl mx-auto overflow-hidden border-2 border-amber-400 mb-3">
                <img src={selectedBooking.supplierPhoto} alt={selectedBooking.supplierName} className="w-full h-full object-cover" />
              </div>

              <h4 className="text-lg font-bold">Rate {selectedBooking.supplierName}</h4>
              <p className="text-xs text-neutral-400 mb-4">{selectedBooking.supplierCategory} Service</p>

              {/* Star Picker */}
              <div className="flex justify-center gap-2 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRatingStars(star)}
                    className="p-2 transition-transform hover:scale-125"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= ratingStars ? 'text-amber-400 fill-amber-400' : 'text-neutral-700'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Write your service feedback review..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs focus:border-amber-400 outline-none text-white mb-4"
              />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowRatingModal(false)}
                  className="flex-1 py-2.5 bg-neutral-800 text-neutral-300 rounded-xl text-xs font-bold"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleSubmitRating}
                  className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded-xl text-xs"
                >
                  Submit Rating
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
