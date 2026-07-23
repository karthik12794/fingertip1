import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Trophy, Crown, Medal, Sparkles, Coins, Gift, Flame, ArrowRight, CheckCircle2, Star, ShieldCheck, Zap, X, Users, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const GamificationLeaderboardModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { user, addWalletTransaction, triggerConfetti, triggerDynamicIsland } = useApp();
  const [activeTab, setActiveTab] = useState<'ranks' | 'membership' | 'challenges' | 'achievements'>('ranks');
  const [showCoinFly, setShowCoinFly] = useState(false);

  if (!isOpen) return null;

  // Supplier Rank Board Data (Feature 106 & 107)
  const topSuppliers = [
    { rank: '🥇 1st', name: 'Rajesh Kumar Sharma', category: 'Plumber', jobsCompleted: 480, rating: 4.9, earnings: '₹1,24,000', badge: '🏆 Monthly Champion' },
    { rank: '🥈 2nd', name: 'Suresh Varma', category: 'Electrician', jobsCompleted: 420, rating: 4.8, earnings: '₹98,500', badge: '⭐ Supplier of Week' },
    { rank: '🥉 3rd', name: 'Ravi Teja', category: 'AC Repair', jobsCompleted: 390, rating: 4.9, earnings: '₹89,000', badge: '🔥 Trending Pro' },
    { rank: '4th', name: 'Laxman Prasad', category: 'Painter', jobsCompleted: 310, rating: 4.7, earnings: '₹72,000', badge: '💎 Verified Expert' },
  ];

  // Daily Challenges Data (Feature 120)
  const challenges = [
    { id: 1, title: 'Book 1 Emergency Service', reward: '50 Wallet Coins', progress: 1, total: 1, completed: true },
    { id: 2, title: 'Refer 2 Friends to FingerTip', reward: '₹100 Cash Coupon', progress: 1, total: 2, completed: false },
    { id: 3, title: 'Complete Profile Details', reward: '100 Loyalty Points', progress: 100, total: 100, completed: true },
  ];

  // Membership Tier Plans (Feature 108 & 122)
  const membershipPlans = [
    { name: 'Silver Tier', price: 'Free', perk: '5% Off all bookings', badge: '🥉 Bronze Member', color: 'border-neutral-700 bg-neutral-900' },
    { name: 'Gold Tier', price: '₹199 / mo', perk: 'Zero Service Fee + Priority Dispatch', badge: '🥇 Gold Member', color: 'border-amber-500 bg-amber-950/30' },
    { name: 'Diamond VIP', price: '₹499 / mo', perk: 'Dedicated Personal Concierge + 20% OFF', badge: '💎 Diamond VIP', color: 'border-cyan-500 bg-cyan-950/30' },
  ];

  const handleClaimCoins = () => {
    setShowCoinFly(true);
    triggerConfetti();
    addWalletTransaction({
      userId: user?.id || 'usr-101',
      type: 'Credit',
      amount: 50,
      description: 'Daily Challenge Reward Coins 🪙',
      status: 'Success',
    });
    triggerDynamicIsland('Coins Claimed! 🪙', '+50 FingerTip Gold Coins added to your Wallet!');
    setTimeout(() => setShowCoinFly(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-white flex flex-col max-h-[90vh]">
        
        {/* Animated Flying Coins Effect (Feature 104) */}
        <AnimatePresence>
          {showCoinFly && (
            <motion.div
              initial={{ scale: 0, y: 100, opacity: 0 }}
              animate={{ scale: [1, 1.5, 0.8], y: -200, opacity: [1, 1, 0] }}
              transition={{ duration: 1.5 }}
              className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center"
            >
              <div className="flex items-center gap-2 p-6 rounded-full bg-amber-500 text-black font-black text-2xl shadow-[0_0_50px_#f59e0b]">
                <Coins className="w-10 h-10 text-black animate-spin" />
                <span>+50 COINS ADDED TO WALLET! 🪙</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-neutral-900 via-neutral-950 to-black border-b border-neutral-800 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>Feature 106, 108 & 120 - Gamification Suite</span>
            </div>
            <h2 className="text-xl font-black text-white">Leaderboards, Membership & Challenges</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub Navigation Bar */}
        <div className="flex bg-neutral-900/80 border-b border-neutral-800 p-2 gap-2 overflow-x-auto">
          {[
            { id: 'ranks', label: '🏆 Supplier Rank Board', feature: 'F106' },
            { id: 'membership', label: '💎 VIP Membership Tiers', feature: 'F108' },
            { id: 'challenges', label: '🎯 Daily Challenges', feature: 'F120' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* TAB 1: SUPPLIER RANK BOARD (Feature 106 & 107) */}
          {activeTab === 'ranks' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/20 to-yellow-500/10 border border-amber-500/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-amber-500 text-black">
                    <Crown className="w-8 h-8 text-black animate-bounce" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-amber-300">Monthly Champion Trophy Winner</h3>
                    <p className="text-xs text-neutral-300">Rajesh Kumar Sharma • 480 Jobs Completed</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-amber-400 font-mono">₹1,24,000</div>
                  <div className="text-[10px] text-neutral-400 font-bold uppercase">Total Monthly Earnings</div>
                </div>
              </div>

              {/* Ranks Table */}
              <div className="space-y-2">
                {topSuppliers.map((sup) => (
                  <div
                    key={sup.name}
                    className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between hover:border-amber-500/50 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-lg font-black text-amber-400 w-12">{sup.rank}</div>
                      <div>
                        <div className="text-sm font-extrabold text-white flex items-center gap-2">
                          <span>{sup.name}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-800 text-amber-400 font-bold">
                            {sup.badge}
                          </span>
                        </div>
                        <div className="text-xs text-neutral-400 font-medium">
                          {sup.category} • {sup.jobsCompleted} Jobs • ⭐ {sup.rating}
                        </div>
                      </div>
                    </div>
                    <div className="text-right font-mono font-bold text-amber-300">{sup.earnings}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: MEMBERSHIP TIERS (Feature 108 & 122) */}
          {activeTab === 'membership' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {membershipPlans.map((plan) => (
                <div
                  key={plan.name}
                  className={`p-6 rounded-3xl border ${plan.color} flex flex-col justify-between space-y-4`}
                >
                  <div>
                    <div className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">{plan.badge}</div>
                    <h3 className="text-xl font-black text-white mt-1">{plan.name}</h3>
                    <div className="text-2xl font-black text-amber-400 font-mono my-2">{plan.price}</div>
                    <p className="text-xs text-neutral-300">{plan.perk}</p>
                  </div>
                  <button
                    onClick={() => {
                      triggerConfetti();
                      triggerDynamicIsland('Membership Upgraded! 💎', `Activated ${plan.name}`);
                    }}
                    className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs cursor-pointer shadow-md"
                  >
                    Select Plan
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: DAILY CHALLENGES (Feature 120) */}
          {activeTab === 'challenges' && (
            <div className="space-y-3">
              {challenges.map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm font-extrabold text-white">{c.title}</div>
                    <div className="text-xs text-amber-400 font-bold mt-0.5">Reward: {c.reward}</div>
                  </div>
                  {c.completed ? (
                    <button
                      onClick={handleClaimCoins}
                      className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs shadow-md cursor-pointer animate-pulse"
                    >
                      Claim 🪙
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-neutral-500">In Progress ({c.progress}/{c.total})</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
