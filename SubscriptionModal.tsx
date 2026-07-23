import React, { useState } from 'react';
import { motion } from 'motion/react';
import { QrCode, CheckCircle, ShieldCheck, Sparkles, CreditCard, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const SubscriptionModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { activateSubscription, isSubscriptionActive } = useApp();
  const [paymentMethod, setPaymentMethod] = useState<'PhonePe' | 'GooglePay' | 'Paytm'>('PhonePe');
  const [txnId, setTxnId] = useState('');
  const [amount, setAmount] = useState('40');
  const [errorMsg, setErrorMsg] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  if (!isOpen) return null;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!txnId || txnId.length < 4) {
      setErrorMsg('Please enter a valid Transaction ID');
      return;
    }
    setErrorMsg('');
    setIsVerifying(true);

    setTimeout(() => {
      setIsVerifying(false);
      activateSubscription(txnId, parseInt(amount) || 40);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-md bg-neutral-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(234,179,8,0.25)] text-white text-center"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white"
        >
          ✕
        </button>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FingerTip Premium Membership</span>
        </div>

        <h3 className="text-2xl font-black text-white mb-1">Monthly Plan - ₹40</h3>
        <p className="text-xs text-neutral-400 mb-6">
          Enjoy Zero Platform Fees, Priority Emergency Booking & Exclusive Discounts.
        </p>

        {/* Payment Methods */}
        <div className="flex justify-center gap-2 mb-6">
          {(['PhonePe', 'GooglePay', 'Paytm'] as const).map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => setPaymentMethod(method)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                paymentMethod === method
                  ? 'bg-amber-500 text-black border-amber-400 shadow-lg'
                  : 'bg-neutral-950 text-neutral-400 border-neutral-800 hover:text-white'
              }`}
            >
              {method}
            </button>
          ))}
        </div>

        {/* QR Code Container */}
        <div className="bg-white p-4 rounded-2xl w-48 h-48 mx-auto mb-4 border-4 border-amber-400 shadow-xl flex flex-col items-center justify-center relative">
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=kandimallakarthik4@ybl&pn=Kandimalla%20Karthik&am=40&cu=INR"
            alt="Payment QR"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="text-xs font-semibold text-amber-300 mb-4 bg-neutral-950 py-2 rounded-xl border border-neutral-800">
          Receiver: <span className="text-white font-bold">Kandimalla Karthik</span>
        </div>

        {errorMsg && (
          <div className="text-xs text-rose-400 bg-rose-500/10 p-2 rounded-xl mb-3">
            {errorMsg}
          </div>
        )}

        {/* Transaction ID & Amount Form */}
        <form onSubmit={handlePay} className="space-y-3">
          <div className="grid grid-cols-2 gap-2 text-left">
            <div>
              <label className="block text-[10px] font-semibold text-neutral-400 mb-1">
                Transaction ID
              </label>
              <input
                type="text"
                required
                placeholder="e.g. TXN987213"
                value={txnId}
                onChange={(e) => setTxnId(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white font-mono outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-neutral-400 mb-1">
                Amount (₹)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white font-mono outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-neutral-800 text-neutral-300 rounded-xl text-xs font-bold hover:bg-neutral-700"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={isVerifying}
              className="flex-1 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-extrabold rounded-xl text-xs shadow-lg shadow-amber-500/20"
            >
              {isVerifying ? 'Verifying TXN...' : 'Pay ₹40 & Activate'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
