import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, ArrowDownRight, ArrowUpRight, ShieldCheck, CheckCircle2, Building, Send, DollarSign, History } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const WalletView: React.FC = () => {
  const { user, walletTransactions, addWalletTransaction, triggerConfetti } = useApp();
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);

  // Withdraw form fields
  const [accountHolder, setAccountHolder] = useState(user?.name || 'Karthik Kandimalla');
  const [bankNumber, setBankNumber] = useState('918237465012');
  const [ifsc, setIfsc] = useState('SBIN0004821');
  const [upiId, setUpiId] = useState('karthik@ybl');
  const [withdrawAmount, setWithdrawAmount] = useState('500');
  const [withdrawMethod, setWithdrawMethod] = useState<'upi' | 'bank'>('upi');
  const [errorMsg, setErrorMsg] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(withdrawAmount) || 0;

    if (amount <= 0) {
      setErrorMsg('Enter valid withdrawal amount');
      return;
    }

    if (user && amount > user.walletBalance) {
      setErrorMsg('Insufficient Wallet Balance');
      return;
    }

    setIsProcessing(true);
    setErrorMsg('');

    setTimeout(() => {
      setIsProcessing(false);
      addWalletTransaction({
        userId: user?.id || 'usr-101',
        type: 'Withdrawal',
        amount: amount,
        description: withdrawMethod === 'upi' ? `Transferred to UPI: ${upiId}` : `Transferred to Bank A/C: ${bankNumber}`,
        status: 'Success',
      });

      triggerConfetti();
      setShowWithdrawModal(false);
    }, 1500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 text-white p-2">
      {/* Balance Hero Card */}
      <div className="relative rounded-3xl bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 p-6 sm:p-8 shadow-2xl text-black overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full filter blur-2xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-black/80 uppercase tracking-widest mb-1">
              <Wallet className="w-4 h-4" />
              <span>FingerTip Pay Wallet</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-mono tracking-tight text-black">
              ₹{user?.walletBalance || 0}
            </h2>
            <p className="text-xs text-black/75 font-medium mt-1">Available Instant Balance</p>
          </div>

          <button
            onClick={() => setShowWithdrawModal(true)}
            className="px-6 py-3 bg-black text-amber-400 font-extrabold rounded-2xl shadow-xl hover:bg-neutral-900 transition-all flex items-center gap-2 cursor-pointer text-sm"
          >
            <ArrowUpRight className="w-4 h-4" />
            <span>Withdraw To Bank / UPI</span>
          </button>
        </div>
      </div>

      {/* Wallet History Section */}
      <div className="rounded-3xl bg-neutral-900/90 border border-neutral-800 p-6 shadow-xl backdrop-blur-md">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-800">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
            <History className="w-5 h-5" />
            <h3>Wallet Transaction History</h3>
          </div>
          <span className="text-xs text-neutral-400">{walletTransactions.length} Total Records</span>
        </div>

        <div className="space-y-3">
          {walletTransactions.map((tx) => (
            <div
              key={tx.id}
              className="p-4 rounded-2xl bg-neutral-950/80 border border-neutral-800 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                    tx.type === 'Credit' || tx.type === 'Referral'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {tx.type === 'Credit' || tx.type === 'Referral' ? (
                    <ArrowDownRight className="w-5 h-5" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5" />
                  )}
                </div>

                <div>
                  <div className="text-sm font-bold text-white">{tx.description}</div>
                  <div className="text-xs text-neutral-400 mt-0.5">{tx.date} • ID #{tx.id}</div>
                </div>
              </div>

              <div className="text-right">
                <div
                  className={`text-sm font-bold font-mono ${
                    tx.type === 'Credit' || tx.type === 'Referral'
                      ? 'text-emerald-400'
                      : 'text-rose-400'
                  }`}
                >
                  {tx.type === 'Credit' || tx.type === 'Referral' ? '+' : '-'}₹{tx.amount}
                </div>
                <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold border border-emerald-500/20">
                  {tx.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WITHDRAWAL POPUP MODAL */}
      <AnimatePresence>
        {showWithdrawModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-neutral-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-white"
            >
              <button
                onClick={() => setShowWithdrawModal(false)}
                className="absolute top-5 right-5 text-neutral-400 hover:text-white"
              >
                ✕
              </button>

              <h3 className="text-xl font-bold text-white mb-1">Withdraw Money</h3>
              <p className="text-xs text-neutral-400 mb-6">
                Transfer your wallet balance directly to Bank A/C or UPI.
              </p>

              {errorMsg && (
                <div className="mb-4 p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                  {errorMsg}
                </div>
              )}

              {/* Method Switcher */}
              <div className="flex bg-neutral-950 p-1 rounded-2xl border border-neutral-800 mb-4">
                <button
                  type="button"
                  onClick={() => setWithdrawMethod('upi')}
                  className={`flex-1 py-2 text-xs font-semibold rounded-xl ${
                    withdrawMethod === 'upi' ? 'bg-amber-500 text-black' : 'text-neutral-400'
                  }`}
                >
                  UPI Instant Transfer
                </button>
                <button
                  type="button"
                  onClick={() => setWithdrawMethod('bank')}
                  className={`flex-1 py-2 text-xs font-semibold rounded-xl ${
                    withdrawMethod === 'bank' ? 'bg-amber-500 text-black' : 'text-neutral-400'
                  }`}
                >
                  Bank Account
                </button>
              </div>

              <form onSubmit={handleWithdrawSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">
                    Account Holder Name
                  </label>
                  <input
                    type="text"
                    required
                    value={accountHolder}
                    onChange={(e) => setAccountHolder(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                {withdrawMethod === 'upi' ? (
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1">
                      UPI ID
                    </label>
                    <input
                      type="text"
                      required
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. name@upi"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1">
                        Bank Account Number
                      </label>
                      <input
                        type="text"
                        required
                        value={bankNumber}
                        onChange={(e) => setBankNumber(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1">
                        IFSC Code
                      </label>
                      <input
                        type="text"
                        required
                        value={ifsc}
                        onChange={(e) => setIfsc(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white uppercase"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">
                    Withdrawal Amount (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white font-mono"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowWithdrawModal(false)}
                    className="flex-1 py-3 bg-neutral-800 text-neutral-300 rounded-xl text-xs font-bold"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded-xl text-xs shadow-lg shadow-amber-500/20"
                  >
                    {isProcessing ? 'Processing Transfer...' : 'Confirm Withdraw'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
