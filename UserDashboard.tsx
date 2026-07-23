import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Mic,
  SlidersHorizontal,
  Sparkles,
  Zap,
  MapPin,
  Star,
  Clock,
  Share2,
  Gift,
  Heart,
  TrendingUp,
  X,
  PhoneCall,
  Flame,
  Award,
  Filter,
  CheckCircle,
  Sun,
  CloudRain,
  Moon,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SERVICE_CATEGORIES_LIST } from '../../data/mockData';
import { ServiceCategory, SupplierProfile, Booking } from '../../types';
import { InteractiveMap } from '../map/InteractiveMap';
import { SupplierCard } from '../common/SupplierCard';
import { BookingModal } from './BookingModal';
import { WalletView } from './WalletView';
import { ServiceHistoryView } from './ServiceHistoryView';
import { FavoritesView } from './FavoritesView';
import { FakeLiveUserCounter, AnimatedHomepageStats } from '../common/FakeLiveUserCounter';
import { DailyTipsWidget } from '../common/DailyTipsWidget';
import { BeforeAfterSlider } from '../common/BeforeAfterSlider';
import { ServiceProgressRing } from '../common/ServiceProgressRing';
import { Globe3DLocationModal } from '../common/Globe3DLocationModal';
import { AIRobotAssistant } from '../common/AIRobotAssistant';
import { SmartDashboardSummary } from '../common/SmartDashboardSummary';
import { Interactive3DHouseView } from '../common/Interactive3DHouseView';
import { AIPriceAndBudgetMeter } from '../common/AIPriceAndBudgetMeter';
import { GamificationLeaderboardModal } from '../common/GamificationLeaderboardModal';
import { LiveTrackingCCTVModal } from '../common/LiveTrackingCCTVModal';
import { SurpriseWelcomeModal } from '../common/SurpriseWelcomeModal';
import { SmartWidgetsSuite } from '../common/SmartWidgetsSuite';

interface Props {
  onOpenSubscription: () => void;
}

export const UserDashboard: React.FC<Props> = ({ onOpenSubscription }) => {
  const {
    suppliers,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    recentlyViewed,
    favorites,
    user,
    bookings,
    setIsEmergencyModalOpen,
    setIsVoiceSearchOpen,
    festivalTheme,
    setFestivalTheme,
    weatherAtmosphere,
    setWeatherAtmosphere,
    setIsWheelOpen,
    setIsComparisonOpen,
    setCertificateBooking,
    t,
    triggerConfetti,
    addNotification,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'home' | 'favorites' | 'history' | 'wallet'>('home');
  const [selectedSupplierForBooking, setSelectedSupplierForBooking] = useState<SupplierProfile | null>(null);
  const [isEmergencyBooking, setIsEmergencyBooking] = useState(false);

  // Filter & Sort modal states
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [minRatingFilter, setMinRatingFilter] = useState(0);
  const [maxPriceFilter, setMaxPriceFilter] = useState(1000);
  const [sortOption, setSortOption] = useState<'rating' | 'price_low' | 'nearest' | 'exp'>('rating');

  // Share supplier modal
  const [shareModalSupplier, setShareModalSupplier] = useState<SupplierProfile | null>(null);

  // Modal states for 3D Globe, Gamification Leaderboard & Live Tracking
  const [isGlobeOpen, setIsGlobeOpen] = useState(false);
  const [isGamificationOpen, setIsGamificationOpen] = useState(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);

  // Active user bookings for live ring tracker
  const activeUserBookings = bookings.filter((b) => b.stage !== 'Completed' && b.stage !== 'Cancelled');

  // Filtered & Sorted Suppliers
  let displayedSuppliers = suppliers.filter((s) => {
    const matchCat = selectedCategory === 'All' || s.category === selectedCategory;
    const matchSearch =
      !searchQuery ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchRating = s.rating >= minRatingFilter;
    const matchPrice = s.hourlyRate <= maxPriceFilter;
    return matchCat && matchSearch && matchRating && matchPrice && !s.isBanned;
  });

  // Sort
  displayedSuppliers = [...displayedSuppliers].sort((a, b) => {
    if (sortOption === 'rating') return b.rating - a.rating;
    if (sortOption === 'price_low') return a.hourlyRate - b.hourlyRate;
    if (sortOption === 'exp') return b.experienceYears - a.experienceYears;
    if (sortOption === 'nearest') return (a.distanceKm || 1) - (b.distanceKm || 1);
    return 0;
  });

  // AI Recommendations (Top Rated)
  const aiRecommendations = suppliers.filter((s) => s.rating >= 4.8).slice(0, 4);

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(`https://fingertip.com/join?ref=${user?.referralCode || 'FT24873'}`);
    triggerConfetti();
    addNotification({
      title: 'Referral Link Copied 🎁',
      message: 'Share code ' + user?.referralCode + ' with friends to earn ₹50 each!',
      type: 'system',
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-4 text-white space-y-6">
      {/* Feature 54: Fake Live User Counter Bar */}
      <FakeLiveUserCounter />

      {/* Sub-Navigation Tabs Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-neutral-900/90 border border-neutral-800 p-2 sm:p-3 rounded-2xl backdrop-blur-md">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              activeTab === 'home'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Explore Services
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              activeTab === 'favorites'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Favorites ({favorites.length})
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              activeTab === 'history'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Booking History ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('wallet')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              activeTab === 'wallet'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Wallet (₹{user?.walletBalance || 0})
          </button>
        </div>

        {/* Buy Subscription Action */}
        <button
          onClick={onOpenSubscription}
          className="px-4 py-2 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-black text-xs font-extrabold rounded-xl shadow-lg hover:scale-105 transition-transform flex items-center gap-1.5 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Buy Subscription (₹40)</span>
        </button>
      </div>

      {/* Feature 53: Live Active Booking Tracker Rings */}
      {activeUserBookings.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            Live Active Service Tracker
          </h3>
          {activeUserBookings.map((b) => (
            <ServiceProgressRing key={b.id} status={b.stage} estimatedArrivalMinutes={12} />
          ))}
        </div>
      )}

      {/* RENDER VIEW TAB CONTENT */}
      {activeTab === 'wallet' ? (
        <WalletView />
      ) : activeTab === 'history' ? (
        <ServiceHistoryView />
      ) : activeTab === 'favorites' ? (
        <FavoritesView onBookNow={(sup) => setSelectedSupplierForBooking(sup)} />
      ) : (
        /* HOME EXPLORE VIEW */
        <div className="space-y-8">
          {/* Daily Offer Banner */}
          <div className="relative rounded-3xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 p-6 sm:p-8 text-black overflow-hidden shadow-2xl flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2 max-w-lg z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-amber-400 text-xs font-extrabold rounded-full">
                <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-pulse" />
                <span>SPECIAL TODAY OFFER</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-black">
                20% OFF On First Service Booking!
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-black/80">
                Use coupon code <span className="underline font-extrabold">SAVE50</span> or <span className="underline font-extrabold">WELCOME20</span> at checkout.
              </p>
            </div>

            {/* Emergency Priority Button */}
            <div className="z-10 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setIsEmergencyBooking(true);
                  setSelectedSupplierForBooking(suppliers[0]);
                }}
                className="px-6 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs sm:text-sm shadow-[0_0_30px_rgba(225,29,72,0.6)] animate-pulse flex items-center justify-center gap-2 cursor-pointer border-2 border-white"
              >
                <Zap className="w-5 h-5 fill-white" />
                <span>EMERGENCY DISPATCH (5 MIN)</span>
              </button>

              <button
                onClick={() => setIsWheelOpen(true)}
                className="px-5 py-3.5 rounded-2xl bg-black text-amber-400 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-zinc-900 transition shadow-lg"
              >
                <Gift className="w-4 h-4 text-amber-400 animate-bounce" />
                <span>SPIN WHEEL 🎡</span>
              </button>
            </div>
          </div>

          {/* Theme & Weather Controls Bar (Feature 65 & 81) */}
          <div className="bg-zinc-950/80 border border-zinc-800 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-zinc-400 font-bold uppercase text-[10px]">Festival Theme:</span>
              {(['diwali', 'christmas', 'independence', 'none'] as const).map((thm) => (
                <button
                  key={thm}
                  onClick={() => setFestivalTheme(thm)}
                  className={`px-2.5 py-1 rounded-lg font-bold capitalize transition ${
                    festivalTheme === thm
                      ? 'bg-amber-500 text-black'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  {thm === 'diwali' ? '🪔 Diwali' : thm === 'christmas' ? '❄️ Christmas' : thm === 'independence' ? '🇮🇳 Flag' : 'Off'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-zinc-400 font-bold uppercase text-[10px]">Atmosphere:</span>
              {(['sunny', 'rain', 'clouds', 'night'] as const).map((wt) => (
                <button
                  key={wt}
                  onClick={() => setWeatherAtmosphere(wt)}
                  className={`px-2.5 py-1 rounded-lg font-bold capitalize transition ${
                    weatherAtmosphere === wt
                      ? 'bg-blue-500 text-white'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  {wt === 'sunny' ? '☀️ Clear' : wt === 'rain' ? '🌧️ Rain' : wt === 'clouds' ? '☁️ Cloud' : '🌙 Night'}
                </button>
              ))}
            </div>
          </div>

          {/* Search & Category Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              {/* Search Box */}
              <div className="relative flex-1 min-w-[280px]">
                <Search className="absolute left-4 top-3.5 w-4 h-4 text-amber-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Electrician, Plumber, AC Repair, Maid, Cook..."
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl pl-11 pr-10 py-3 text-xs sm:text-sm text-white outline-none focus:border-amber-400 shadow-xl"
                />
                <button
                  onClick={() => setIsVoiceSearchOpen(true)}
                  className="absolute right-3 top-3 text-amber-400 hover:scale-110 transition-transform"
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>

              {/* Compare Button (Feature 71) */}
              <button
                onClick={() => setIsComparisonOpen(true)}
                className="px-4 py-3 bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-amber-400 text-xs font-bold rounded-2xl flex items-center gap-2 cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-amber-400" />
                <span>Compare Partners ⚖️</span>
              </button>

              {/* Feature 91: 3D Globe Location Trigger */}
              <button
                onClick={() => setIsGlobeOpen(true)}
                className="px-4 py-3 bg-neutral-900 border border-amber-500/40 hover:border-amber-400 text-amber-300 text-xs font-bold rounded-2xl flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10"
              >
                <MapPin className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>3D India Globe 🌐</span>
              </button>

              {/* Feature 106 & 120: Gamification Leaderboard Trigger */}
              <button
                onClick={() => setIsGamificationOpen(true)}
                className="px-4 py-3 bg-neutral-900 border border-amber-500/40 hover:border-amber-400 text-amber-300 text-xs font-bold rounded-2xl flex items-center gap-2 cursor-pointer"
              >
                <Award className="w-4 h-4 text-amber-400" />
                <span>Ranks & Rewards 🏆</span>
              </button>

              {/* Feature 111 & 140: GPS & CCTV Tracking Trigger */}
              <button
                onClick={() => setIsTrackingModalOpen(true)}
                className="px-4 py-3 bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-emerald-400 text-xs font-bold rounded-2xl flex items-center gap-2 cursor-pointer"
              >
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Live GPS & CCTV 📡</span>
              </button>

              {/* Filter & Sort Trigger Button */}
              <button
                onClick={() => setShowFilterModal(true)}
                className="px-4 py-3 bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-white text-xs font-bold rounded-2xl flex items-center gap-2 cursor-pointer"
              >
                <Filter className="w-4 h-4 text-amber-400" />
                <span>Filter & Sort</span>
              </button>
            </div>

            {/* 20 Service Category Badges Grid */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                  Select Home Service Category (20 Services)
                </h3>
                {selectedCategory !== 'All' && (
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className="text-xs text-amber-400 hover:underline"
                  >
                    Clear Filter
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-2.5">
                {SERVICE_CATEGORIES_LIST.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat === selectedCategory ? 'All' : cat)}
                    className={`p-2.5 rounded-2xl border text-[11px] font-bold text-center transition-all cursor-pointer truncate ${
                      selectedCategory === cat
                        ? 'bg-amber-500 text-black border-amber-300 shadow-lg shadow-amber-500/20 scale-105'
                        : 'bg-neutral-900/90 text-neutral-300 border-neutral-800 hover:border-amber-500/50 hover:text-amber-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Daily Safety & Maintenance Tip Widget (Feature 87) */}
          <DailyTipsWidget />

          {/* Feature 61: Animated Homepage Live Statistics */}
          <AnimatedHomepageStats />

          {/* Interactive GPS Map View Component */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-400" />
                <span>Interactive Live Location Map</span>
              </h3>
              <span className="text-xs text-neutral-400">Pulsing User Location & Live Pins</span>
            </div>
            <InteractiveMap onSelectSupplier={(sup) => setSelectedSupplierForBooking(sup)} />
          </div>

          {/* Feature 78: Before & After Repair Showcase */}
          <div>
            <h3 className="text-sm font-extrabold text-amber-400 uppercase tracking-wider mb-3">
              ✨ Live Repair Work Quality Showcase
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <BeforeAfterSlider
                title="Plumbing Bathroom Pipe Overhaul"
                beforeImg="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80"
                afterImg="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=600&q=80"
              />
              <BeforeAfterSlider
                title="Modular Kitchen Electrical & Counter Repair"
                beforeImg="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80"
                afterImg="https://images.unsplash.com/photo-1556911220-b15b29be8c8f?auto=format&fit=crop&w=600&q=80"
              />
            </div>
          </div>

          {/* AI Smart Recommendation Section (Feature 50 & 86) */}
          <div className="p-6 rounded-3xl bg-neutral-900/80 border border-amber-500/30 backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-400 font-extrabold text-base">
                <Sparkles className="w-5 h-5 text-amber-400 animate-spin" />
                <h3>AI Smart Recommended Partners</h3>
              </div>
              <span className="text-xs text-neutral-400">Based on high 4.8+ ratings</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {aiRecommendations.map((sup) => (
                <div
                  key={sup.id}
                  onClick={() => setSelectedSupplierForBooking(sup)}
                  className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-amber-400 transition-all cursor-pointer flex items-center gap-3"
                >
                  <img src={sup.photoUrl} alt={sup.name} className="w-12 h-12 rounded-xl object-cover border border-amber-400" />
                  <div className="overflow-hidden">
                    <h4 className="font-bold text-xs text-white truncate">{sup.name}</h4>
                    <p className="text-[10px] text-neutral-400">{sup.category} • ⭐{sup.rating}</p>
                    <p className="text-[10px] text-amber-400 font-mono font-bold mt-1">₹{sup.hourlyRate}/hr</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Supplier Cards List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                Available Service Partners ({displayedSuppliers.length})
              </h3>
              <span className="text-xs text-neutral-400">Sorted by {sortOption}</span>
            </div>

            {displayedSuppliers.length === 0 ? (
              <div className="py-16 text-center bg-neutral-900/50 border border-neutral-800 rounded-3xl text-neutral-400 text-sm">
                No active service partners found for your query. Try resetting filters or changing category!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedSuppliers.map((sup) => (
                  <SupplierCard key={sup.id} supplier={sup} />
                ))}
              </div>
            )}
          </div>

          {/* Refer & Earn Banner (Feature 36) */}
          <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold">
                <Gift className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-white">Refer & Earn ₹50 Wallet Credit</h4>
                <p className="text-xs text-neutral-400">
                  Your code: <span className="text-amber-400 font-mono font-bold">{user?.referralCode}</span>
                </p>
              </div>
            </div>
            <button
              onClick={handleCopyReferral}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs rounded-xl shadow-md cursor-pointer"
            >
              Copy Referral Link
            </button>
          </div>

          {/* FEATURE 95, 143 & 151: INTERACTIVE 3D HOUSE MAP */}
          <Interactive3DHouseView />

          {/* FEATURE 98, 99 & 100: AI PRICE ESTIMATOR & SMART BUDGET METER */}
          <AIPriceAndBudgetMeter />

          {/* FEATURE 124, 131 & 134: SMART WIDGETS SUITE */}
          <SmartWidgetsSuite />

          {/* FEATURES 191 to 215: SMART HOME DASHBOARD SUMMARY & TOOLS */}
          <SmartDashboardSummary />
        </div>
      )}

      {/* FILTER & SORT MODAL */}
      <AnimatePresence>
        {showFilterModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-neutral-900 border border-amber-500/40 rounded-3xl p-6 shadow-2xl text-white space-y-4"
            >
              <button
                onClick={() => setShowFilterModal(false)}
                className="absolute top-5 right-5 text-neutral-400 hover:text-white"
              >
                ✕
              </button>

              <h3 className="text-lg font-bold text-white mb-2">Filter & Sort Options</h3>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  Sort By
                </label>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="rating">Highest Rating</option>
                  <option value="price_low">Lowest Price</option>
                  <option value="nearest">Nearest Location</option>
                  <option value="exp">Most Experienced</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  Minimum Rating (⭐ {minRatingFilter}+)
                </label>
                <input
                  type="range"
                  min={0}
                  max={5}
                  step={0.5}
                  value={minRatingFilter}
                  onChange={(e) => setMinRatingFilter(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  Max Hourly Rate (₹{maxPriceFilter})
                </label>
                <input
                  type="range"
                  min={100}
                  max={1000}
                  step={50}
                  value={maxPriceFilter}
                  onChange={(e) => setMaxPriceFilter(parseInt(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <button
                onClick={() => setShowFilterModal(false)}
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs rounded-xl shadow-md cursor-pointer"
              >
                Apply Filters & Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* BOOKING MODAL */}
      <BookingModal
        isOpen={!!selectedSupplierForBooking}
        supplier={selectedSupplierForBooking}
        isEmergency={isEmergencyBooking}
        onClose={() => {
          setSelectedSupplierForBooking(null);
          setIsEmergencyBooking(false);
        }}
        onSuccessBooking={() => {
          setSelectedSupplierForBooking(null);
          setIsEmergencyBooking(false);
          setActiveTab('history');
        }}
      />

      {/* FEATURE 91: 3D GLOBE LOCATION SELECTION MODAL */}
      <Globe3DLocationModal isOpen={isGlobeOpen} onClose={() => setIsGlobeOpen(false)} />

      {/* FEATURE 106, 108 & 120: GAMIFICATION LEADERBOARD MODAL */}
      <GamificationLeaderboardModal isOpen={isGamificationOpen} onClose={() => setIsGamificationOpen(false)} />

      {/* FEATURE 111 & 140: GPS & CCTV LIVE TRACKING MODAL */}
      <LiveTrackingCCTVModal isOpen={isTrackingModalOpen} onClose={() => setIsTrackingModalOpen(false)} />

      {/* FEATURE 92, 118 & 156: FLOATING AI ROBOT ASSISTANT & DRONE */}
      <AIRobotAssistant />

      {/* FEATURE 190: SURPRISE WELCOME ANIMATION MODAL */}
      <SurpriseWelcomeModal />
    </div>
  );
};

