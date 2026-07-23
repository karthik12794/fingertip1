import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, Wallet, Heart, Bell, Clock, RefreshCw, Copy, Check, Star, Award, Flame, Zap, MapPin, BarChart3, AlertCircle, ShieldCheck, Home, Building, Plus, ArrowRight, Sparkles, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SmartDashboardSummary: React.FC = () => {
  const { user, walletBalance, bookings, favorites, suppliers, setSelectedCategory, triggerDynamicIsland, addNotification } = useApp();

  const [copiedBookingId, setCopiedBookingId] = useState<string | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<'Home' | 'Office' | 'Other'>('Home');
  const [userBookingNote, setUserBookingNote] = useState('Please Ring Doorbell and wear shoe covers.');

  // Feature 195 & 196: Copy Booking ID
  const sampleBookingId = 'HE202600145';
  const handleCopyBookingId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedBookingId(id);
    triggerDynamicIsland('Booking ID Copied! 📋', `Copied ${id} to Clipboard`);
    setTimeout(() => setCopiedBookingId(null), 2000);
  };

  // Feature 192: Recently Booked Services (Last 10)
  const recentBookings = bookings.slice(0, 10);

  // Feature 198: Top Rated Suppliers
  const topRatedSuppliers = suppliers.filter((s) => s.rating >= 4.8).slice(0, 10);

  // Feature 197: Active Categories
  const categoryCounts = [
    { cat: 'Electrician', active: 12, color: 'text-amber-400' },
    { cat: 'Plumber', active: 18, color: 'text-blue-400' },
    { cat: 'Cleaner', active: 9, color: 'text-emerald-400' },
    { cat: 'AC Repair', active: 15, color: 'text-cyan-400' },
  ];

  // Feature 208: City Statistics
  const cityStats = [
    { city: 'Hyderabad', count: 120 },
    { city: 'Vijayawada', count: 75 },
    { city: 'Bengaluru', count: 140 },
    { city: 'Mumbai', count: 160 },
  ];

  return (
    <div className="space-y-6">
      
      {/* FEATURE 212 & 213: NEW SUPPLIER & TODAY'S BEST DEAL BANNERS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Feature 213: Best Deal */}
        <div className="p-4 rounded-3xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black shadow-xl flex items-center justify-between border-2 border-white/80">
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase tracking-widest font-black bg-black text-amber-400 px-2 py-0.5 rounded-full">
              FEATURE 213 • TODAY'S BEST DEAL
            </span>
            <h4 className="text-lg font-black text-black">Get 20% OFF on AC Jet Wash Service</h4>
            <p className="text-xs text-black/80 font-bold">Use Code: FINGERTIP20 at checkout</p>
          </div>
          <button
            onClick={() => {
              setSelectedCategory('AC Repair');
              triggerDynamicIsland('Deal Applied! 🏷️', 'Filtered AC Repair suppliers for 20% discount');
            }}
            className="px-4 py-2 rounded-2xl bg-black text-amber-400 font-extrabold text-xs shadow-md hover:bg-neutral-900 transition cursor-pointer whitespace-nowrap"
          >
            Claim 20% OFF →
          </button>
        </div>

        {/* Feature 212: New Supplier Joined Banner */}
        <div className="p-4 rounded-3xl bg-neutral-900 border border-amber-500/40 text-white shadow-xl flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[10px] font-mono uppercase tracking-widest font-black text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
              NEW SUPPLIER JOINED (FEATURE 212)
            </span>
            <h4 className="text-sm font-black text-white">Laxman Prasad (Master Painter) Joined</h4>
            <p className="text-xs text-neutral-400">Verified 10+ Yrs Exp • 15 Mins Nearby</p>
          </div>
          <button
            onClick={() => setSelectedCategory('Painter')}
            className="px-4 py-2 rounded-2xl bg-amber-500 text-black font-extrabold text-xs hover:bg-amber-400 transition cursor-pointer whitespace-nowrap"
          >
            View Partner →
          </button>
        </div>
      </div>

      {/* FEATURE 191: SMART HOME DASHBOARD CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Wallet Balance Card */}
        <div className="p-4 rounded-3xl bg-neutral-900/90 border border-neutral-800 text-white shadow-xl flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-neutral-400 uppercase font-bold">Wallet Balance</div>
            <div className="text-xl font-black text-emerald-400 font-mono">₹{walletBalance.toFixed(2)}</div>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <Wallet className="w-5 h-5" />
          </div>
        </div>

        {/* Saved Favorites Card */}
        <div className="p-4 rounded-3xl bg-neutral-900/90 border border-neutral-800 text-white shadow-xl flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-neutral-400 uppercase font-bold">Favorite Partners</div>
            <div className="text-xl font-black text-amber-400 font-mono">{favorites.length} Saved</div>
          </div>
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <Heart className="w-5 h-5 fill-amber-400 text-amber-400" />
          </div>
        </div>

        {/* Active Bookings Count */}
        <div className="p-4 rounded-3xl bg-neutral-900/90 border border-neutral-800 text-white shadow-xl flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-neutral-400 uppercase font-bold">Active Bookings</div>
            <div className="text-xl font-black text-cyan-400 font-mono">{bookings.length} Bookings</div>
          </div>
          <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Feature 219: Maintenance Reminder */}
        <div className="p-4 rounded-3xl bg-neutral-900/90 border border-amber-500/40 text-white shadow-xl flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-amber-400 uppercase font-bold">Maintenance Due (F219)</div>
            <div className="text-xs font-black text-amber-300">AC Service Due</div>
          </div>
          <button
            onClick={() => setSelectedCategory('AC Repair')}
            className="px-2.5 py-1.5 rounded-xl bg-amber-500 text-black text-[10px] font-extrabold hover:bg-amber-400 transition cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>

      {/* FEATURE 194 & 195: COST BREAKDOWN & BOOKING ID COPY CARD */}
      <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 text-white space-y-4 shadow-xl backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Feature 194, 195 & 196 - Cost Breakdown & Booking ID</span>
            </div>
            <h3 className="text-lg font-black text-white">Itemized Service Invoice Preview</h3>
          </div>

          {/* Copy Booking ID Button */}
          <button
            onClick={() => handleCopyBookingId(sampleBookingId)}
            className="px-3.5 py-2 rounded-2xl bg-neutral-950 border border-amber-500/40 hover:border-amber-400 text-amber-300 text-xs font-extrabold flex items-center gap-2 cursor-pointer transition shadow-md"
          >
            <Copy className="w-3.5 h-3.5 text-amber-400" />
            <span>ID: {sampleBookingId}</span>
            {copiedBookingId === sampleBookingId ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : null}
          </button>
        </div>

        {/* Cost Table Breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
          <div className="p-3 rounded-2xl bg-neutral-950 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-400 uppercase font-bold">Inspection Charge</div>
            <div className="text-sm font-black text-white font-mono">₹100</div>
          </div>
          <div className="p-3 rounded-2xl bg-neutral-950 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-400 uppercase font-bold">Labour Charge</div>
            <div className="text-sm font-black text-white font-mono">₹300</div>
          </div>
          <div className="p-3 rounded-2xl bg-neutral-950 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-400 uppercase font-bold">Platform Fee</div>
            <div className="text-sm font-black text-white font-mono">₹20</div>
          </div>
          <div className="p-3 rounded-2xl bg-neutral-950 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-400 uppercase font-bold">GST (18%)</div>
            <div className="text-sm font-black text-white font-mono">₹10</div>
          </div>
          <div className="p-3 rounded-2xl bg-amber-500/20 border border-amber-400 text-amber-300">
            <div className="text-[10px] font-mono text-amber-400 uppercase font-extrabold">Total Amount</div>
            <div className="text-base font-black text-amber-400 font-mono">₹430</div>
          </div>
        </div>

        {/* Feature 203 & 204: Booking Notes & Supplier Notes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-3 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-1">
            <div className="text-[10px] font-mono text-amber-400 font-bold uppercase">Customer Note (Feature 203):</div>
            <input
              type="text"
              value={userBookingNote}
              onChange={(e) => setUserBookingNote(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-white outline-none focus:border-amber-400"
            />
          </div>

          <div className="p-3 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-1">
            <div className="text-[10px] font-mono text-emerald-400 font-bold uppercase">Supplier Partner Note (Feature 204):</div>
            <p className="text-xs text-neutral-300 font-medium italic">"Will bring extension cable and safety rubber gloves."</p>
          </div>
        </div>
      </div>

      {/* FEATURE 215: QUICK SELECT SAVED ADDRESSES */}
      <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 text-white space-y-4 shadow-xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
          <MapPin className="w-3.5 h-3.5" />
          <span>Feature 215 - Saved Addresses Quick Select</span>
        </div>
        <h3 className="text-lg font-black text-white">Select Service Delivery Address</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { type: 'Home', icon: Home, addr: 'Flat 402, Jubilee Hills, Hyderabad', default: true },
            { type: 'Office', icon: Building, addr: 'IT Park, Mindspace, Hitec City', default: false },
            { type: 'Other', icon: MapPin, addr: 'Parent Home, Benz Circle, Vijayawada', default: false },
          ].map((a) => {
            const IconComp = a.icon;
            const isSel = selectedAddress === a.type;
            return (
              <button
                key={a.type}
                onClick={() => {
                  setSelectedAddress(a.type as any);
                  triggerDynamicIsland('Address Selected 🏠', `Delivery set to ${a.type}`);
                }}
                className={`p-4 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                  isSel
                    ? 'bg-amber-500/20 border-amber-400 text-white shadow-lg shadow-amber-500/10'
                    : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <IconComp className={`w-4 h-4 ${isSel ? 'text-amber-400' : 'text-neutral-500'}`} />
                    <span className="text-xs font-extrabold">{a.type}</span>
                  </div>
                  {isSel && <Check className="w-4 h-4 text-amber-400" />}
                </div>
                <p className="text-[10px] text-neutral-300 truncate">{a.addr}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* FEATURE 208 & 209: CITY STATS & POPULARITY GRAPH */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Feature 208: City Stats */}
        <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 text-white space-y-4 shadow-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Building className="w-3.5 h-3.5" />
            <span>Feature 208 - City Partner Statistics</span>
          </div>
          <h3 className="text-lg font-black text-white">Active Partners per City</h3>

          <div className="grid grid-cols-2 gap-3">
            {cityStats.map((cs) => (
              <div key={cs.city} className="p-3.5 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-between">
                <span className="text-xs font-extrabold text-neutral-200">{cs.city}</span>
                <span className="text-amber-400 font-mono font-black text-xs">{cs.count} Suppliers</span>
              </div>
            ))}
          </div>
        </div>

        {/* Feature 209: Service Popularity Bar Graph */}
        <div className="p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800 text-white space-y-4 shadow-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Feature 209 - Service Popularity Graph</span>
          </div>
          <h3 className="text-lg font-black text-white">Most Demanded Services</h3>

          <div className="space-y-2.5">
            {[
              { cat: 'Electrical Repairs', pct: 90, color: 'bg-amber-500' },
              { cat: 'Plumbing & Pipe Leak', pct: 75, color: 'bg-blue-500' },
              { cat: 'House Painting', pct: 55, color: 'bg-emerald-500' },
            ].map((sp) => (
              <div key={sp.cat} className="space-y-1">
                <div className="flex justify-between text-xs font-extrabold">
                  <span className="text-neutral-300">{sp.cat}</span>
                  <span className="text-amber-400 font-mono">{sp.pct}%</span>
                </div>
                <div className="w-full bg-neutral-950 h-2 rounded-full overflow-hidden p-0.5 border border-neutral-800">
                  <div className={`h-full ${sp.color} rounded-full`} style={{ width: `${sp.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
