import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, ShieldAlert, Fuel, Navigation, RefreshCw, X, Fingerprint, Eye, Sparkles, MapPin, Phone, CheckCircle2, Siren, Wrench } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  bookingId?: string;
  isEmergencySiren?: boolean;
}

export const LiveTrackingCCTVModal: React.FC<Props> = ({ isOpen, onClose, bookingId, isEmergencySiren = false }) => {
  const { bookings, triggerDynamicIsland } = useApp();
  
  const [activeTab, setActiveTab] = useState<'gps' | 'cCTV' | 'biometric'>('gps');
  const [fuelLevel, setFuelLevel] = useState(85);
  const [supplierProgress, setSupplierProgress] = useState(35);
  const [isReplayingRoute, setIsReplayingRoute] = useState(false);
  const [isBiometricVerified, setIsBiometricVerified] = useState(false);

  // Simulated GPS movement along route
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setSupplierProgress((prev) => (prev >= 100 ? 10 : prev + 2));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const currentBooking = bookings.find((b) => b.id === bookingId) || bookings[0];

  const handleReplayRoute = () => {
    setIsReplayingRoute(true);
    setSupplierProgress(0);
    setTimeout(() => {
      setIsReplayingRoute(false);
      triggerDynamicIsland('GPS Route Replayed 🚚', 'Completed animated route replay!');
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-white flex flex-col">
        
        {/* FEATURE 127: Emergency Red Siren Overlay */}
        {isEmergencySiren && (
          <div className="absolute inset-0 z-50 bg-rose-600/30 border-8 border-rose-600 animate-pulse pointer-events-none flex items-center justify-center">
            <div className="p-4 rounded-3xl bg-rose-600 text-white font-black text-xl flex items-center gap-3 shadow-[0_0_60px_#e11d48]">
              <Siren className="w-8 h-8 animate-bounce" />
              <span>EMERGENCY DISPATCH SIREN ACTIVE (5 MIN ARRIVAL)</span>
            </div>
          </div>
        )}

        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-neutral-900 via-neutral-950 to-black border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Navigation className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-bold uppercase tracking-widest">
                <span>Feature 111, 112 & 140 - GPS & CCTV</span>
              </div>
              <h2 className="text-xl font-black text-white">Live Tracking & Safety Control Center</h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-Tabs */}
        <div className="flex bg-neutral-900/80 border-b border-neutral-800 p-2 gap-2">
          <button
            onClick={() => setActiveTab('gps')}
            className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition cursor-pointer ${
              activeTab === 'gps' ? 'bg-amber-500 text-black' : 'text-neutral-400'
            }`}
          >
            🗺️ Live GPS Route (F111)
          </button>
          <button
            onClick={() => setActiveTab('cCTV')}
            className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition cursor-pointer ${
              activeTab === 'cCTV' ? 'bg-amber-500 text-black' : 'text-neutral-400'
            }`}
          >
            📹 Security CCTV Stream (F140)
          </button>
          <button
            onClick={() => setActiveTab('biometric')}
            className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition cursor-pointer ${
              activeTab === 'biometric' ? 'bg-amber-500 text-black' : 'text-neutral-400'
            }`}
          >
            👆 Biometric ID Verification (F153)
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          
          {/* TAB 1: LIVE GPS ROUTE (Feature 111, 112 & 126) */}
          {activeTab === 'gps' && (
            <div className="space-y-4">
              {/* Distance & Fuel Indicators (Feature 112) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-neutral-400 font-bold uppercase">Distance Away</div>
                    <div className="text-xl font-black text-amber-400 font-mono">2.4 KM Away</div>
                  </div>
                  <MapPin className="w-6 h-6 text-amber-400" />
                </div>

                <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-neutral-400 font-bold uppercase">Estimated Arrival</div>
                    <div className="text-xl font-black text-emerald-400 font-mono">ETA 12 Mins</div>
                  </div>
                  <Navigation className="w-6 h-6 text-emerald-400" />
                </div>

                <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-neutral-400 font-bold uppercase">Partner Bike Fuel</div>
                    <div className="text-xl font-black text-blue-400 font-mono">{fuelLevel}% Fuel</div>
                  </div>
                  <Fuel className="w-6 h-6 text-blue-400" />
                </div>
              </div>

              {/* Simulated Map Canvas Box */}
              <div className="relative w-full h-64 rounded-3xl bg-neutral-950 border border-amber-500/30 overflow-hidden flex items-center justify-center p-4">
                {/* Road Line */}
                <div className="absolute w-full h-3 bg-neutral-800 rounded-full" />
                <div
                  className="absolute h-3 bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full transition-all duration-500"
                  style={{ width: `${supplierProgress}%` }}
                />

                {/* Supplier Moving Icon Marker */}
                <div
                  className="absolute p-3 rounded-full bg-amber-500 text-black shadow-[0_0_20px_#f59e0b] border-2 border-white transition-all duration-500"
                  style={{ left: `calc(${supplierProgress}% - 20px)` }}
                >
                  <Wrench className="w-5 h-5 text-black animate-spin" />
                </div>

                {/* Customer Destination Marker */}
                <div className="absolute right-6 p-3 rounded-full bg-emerald-500 text-black font-black border-2 border-white">
                  🏠 Home
                </div>

                {/* Replay Route Button (Feature 126) */}
                <button
                  onClick={handleReplayRoute}
                  className="absolute bottom-4 left-4 px-4 py-2 rounded-2xl bg-black/80 border border-amber-400/50 text-amber-300 font-extrabold text-xs flex items-center gap-2 hover:bg-neutral-900 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4 text-amber-400" />
                  <span>Replay Supplier Route 🔄</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: FAKE CCTV VIEW (Feature 140) */}
          {activeTab === 'cCTV' && (
            <div className="relative w-full h-72 rounded-3xl bg-neutral-950 border border-emerald-500/40 overflow-hidden flex flex-col justify-between p-4 font-mono text-xs">
              {/* CCTV Overlay Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.08)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between text-emerald-400">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-600 animate-ping" />
                  <span className="font-bold uppercase tracking-widest">CAM-01 • LIVE SECURITY FEED</span>
                </div>
                <span>{new Date().toLocaleTimeString()}</span>
              </div>

              <div className="relative z-10 text-center space-y-2">
                <Video className="w-12 h-12 text-emerald-400 mx-auto animate-pulse" />
                <div className="text-sm font-bold text-emerald-300">
                  {currentBooking?.supplierName || 'Rajesh Kumar Sharma'} is at Work Site
                </div>
                <div className="text-[10px] text-emerald-500 font-mono">
                  FPS: 60 • HD 1080p Encrypted Feed • AI Safety Monitoring Active
                </div>
              </div>

              <div className="relative z-10 text-emerald-400 text-[10px] flex justify-between">
                <span>LAT: 17.4489° N, LNG: 78.3812° E</span>
                <span>SIGNAL: STABLE 5G</span>
              </div>
            </div>
          )}

          {/* TAB 3: BIOMETRIC SCAN (Feature 153 & 154) */}
          {activeTab === 'biometric' && (
            <div className="p-8 rounded-3xl bg-neutral-950 border border-amber-500/30 text-center space-y-4">
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-amber-500/20 animate-spin" />
                <Fingerprint className="w-12 h-12 text-amber-400 animate-pulse" />
              </div>

              <h3 className="text-lg font-black text-white">AI Face & Fingerprint Partner Verification</h3>
              <p className="text-xs text-neutral-400">
                {isBiometricVerified
                  ? '✅ Verified! FingerTip Partner ID Matches Digital Certificate.'
                  : 'Press button to scan partner facial biometrics before work entry.'}
              </p>

              <button
                onClick={() => {
                  setIsBiometricVerified(true);
                  triggerDynamicIsland('Biometric Match! 🛡️', 'Partner Identity 100% Verified.');
                }}
                className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs shadow-lg cursor-pointer"
              >
                Scan Partner Biometrics Now 👆
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
