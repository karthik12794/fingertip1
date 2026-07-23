import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, Compass, ZoomIn, ZoomOut, RefreshCw, Star, CheckCircle2, Phone, MessageSquare, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { STATES_AND_CITIES } from '../../data/mockData';
import { SupplierProfile } from '../../types';

interface Props {
  onSelectSupplier?: (sup: SupplierProfile) => void;
}

export const InteractiveMap: React.FC<Props> = ({ onSelectSupplier }) => {
  const {
    selectedState,
    setSelectedState,
    selectedCity,
    setSelectedCity,
    locationFetched,
    setLocationFetched,
    suppliers,
    setActiveSupplier,
    selectedCategory,
  } = useApp();

  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [showLocationSuccessModal, setShowLocationSuccessModal] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [hoveredSupplier, setHoveredSupplier] = useState<SupplierProfile | null>(null);

  // Live supplier movement simulation
  const [trackingDistanceKm, setTrackingDistanceKm] = useState<number>(2.0);

  useEffect(() => {
    // Simulate live tracking tick
    const interval = setInterval(() => {
      setTrackingDistanceKm((prev) => {
        if (prev <= 0.2) return 2.0;
        return parseFloat((prev - 0.2).toFixed(1));
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleFetchLocation = () => {
    setIsFetchingLocation(true);
    setLocationFetched(false);

    setTimeout(() => {
      setIsFetchingLocation(false);
      setLocationFetched(true);
      setShowLocationSuccessModal(true);
    }, 2800);
  };

  // Filter suppliers by category and city
  const filteredSuppliers = suppliers.filter((s) => {
    const matchCat = selectedCategory === 'All' || s.category === selectedCategory;
    const matchCity = s.city.toLowerCase() === selectedCity.toLowerCase() || s.state.toLowerCase() === selectedState.toLowerCase();
    return matchCat && matchCity && !s.isBanned;
  });

  return (
    <div className="relative w-full rounded-3xl bg-neutral-900/90 border border-amber-500/30 overflow-hidden shadow-2xl text-white my-6 backdrop-blur-xl">
      {/* Top Location Controls Bar */}
      <div className="p-4 sm:p-6 bg-neutral-950/80 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-4 z-20 relative">
        <div className="flex flex-wrap items-center gap-3">
          {/* State Select */}
          <div>
            <label className="block text-[10px] text-amber-400 font-semibold uppercase tracking-wider mb-1">
              State
            </label>
            <select
              value={selectedState}
              onChange={(e) => {
                const newState = e.target.value;
                setSelectedState(newState);
                setSelectedCity(STATES_AND_CITIES[newState]?.[0] || 'Hyderabad');
              }}
              className="bg-neutral-900 border border-neutral-700 text-xs text-white rounded-xl px-3 py-2 outline-none focus:border-amber-400 font-medium"
            >
              {Object.keys(STATES_AND_CITIES).map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* City Select */}
          <div>
            <label className="block text-[10px] text-amber-400 font-semibold uppercase tracking-wider mb-1">
              City
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-neutral-900 border border-neutral-700 text-xs text-white rounded-xl px-3 py-2 outline-none focus:border-amber-400 font-medium"
            >
              {(STATES_AND_CITIES[selectedState] || ['Hyderabad']).map((ct) => (
                <option key={ct} value={ct}>
                  {ct}
                </option>
              ))}
            </select>
          </div>

          {/* Fetch Current Location Button */}
          <div className="self-end">
            <button
              onClick={handleFetchLocation}
              disabled={isFetchingLocation}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black text-xs font-bold rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              {isFetchingLocation ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-black" />
                  <span>Scanning GPS Radar...</span>
                </>
              ) : (
                <>
                  <Compass className="w-4 h-4 text-black" />
                  <span>Fetch Current Location</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live Distance Tracking Display */}
        <div className="flex items-center gap-3 bg-neutral-900 px-3.5 py-1.5 rounded-xl border border-amber-500/20">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <div className="text-xs">
            <span className="text-neutral-400">Nearest Partner: </span>
            <span className="text-amber-400 font-mono font-bold">
              {trackingDistanceKm === 0.2 ? 'Reached Destination!' : `${trackingDistanceKm} km Away`}
            </span>
          </div>
        </div>
      </div>

      {/* Location Found Success Modal Popup */}
      <AnimatePresence>
        {showLocationSuccessModal && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="absolute top-20 left-1/2 -translate-x-1/2 z-40 bg-neutral-950/95 border-2 border-emerald-500 rounded-2xl px-6 py-4 shadow-[0_0_30px_rgba(16,185,129,0.4)] flex items-center gap-3 text-white"
          >
            <CheckCircle2 className="w-6 h-6 text-emerald-400 animate-bounce" />
            <div>
              <div className="text-sm font-bold text-emerald-400">Location Found Successfully</div>
              <div className="text-xs text-neutral-300">
                Found {filteredSuppliers.length} active service partners around {selectedCity}.
              </div>
            </div>
            <button
              onClick={() => setShowLocationSuccessModal(false)}
              className="ml-3 text-xs text-neutral-400 hover:text-white"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Canvas Map Container */}
      <div className="relative w-full h-[400px] sm:h-[480px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900 via-neutral-950 to-black overflow-hidden flex items-center justify-center">
        {/* Animated GPS Radar scanner ring while fetching location */}
        {isFetchingLocation && (
          <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center">
            <div className="relative w-48 h-48 rounded-full border-2 border-amber-400/60 flex items-center justify-center animate-ping">
              <div className="w-32 h-32 rounded-full border border-yellow-300/80 animate-pulse" />
            </div>
            <div className="mt-4 text-amber-400 font-bold text-sm tracking-wider flex items-center gap-2">
              <Navigation className="w-4 h-4 animate-spin" />
              <span>Fixing Satellites & Triangulating {selectedCity}...</span>
            </div>
          </div>
        )}

        {/* Map Grid Roads Visualization */}
        <div
          className="absolute inset-0 opacity-25 pointer-events-none transition-transform duration-300"
          style={{
            transform: `scale(${zoomLevel})`,
            backgroundImage: `
              radial-gradient(circle, #f59e0b 1px, transparent 1px),
              linear-gradient(to right, rgba(245, 158, 11, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(245, 158, 11, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Map Glowing Roads SVG */}
        <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
          <path
            d="M 50 100 Q 200 300 400 200 T 800 350"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="3"
            strokeDasharray="6,6"
            className="animate-pulse"
          />
          <path
            d="M 100 400 C 300 100 500 500 750 150"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
            strokeDasharray="8,8"
          />
        </svg>

        {/* Central User Location Blue Dot */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="relative z-20 flex flex-col items-center"
        >
          {/* Pulse ring */}
          <div className="absolute w-12 h-12 rounded-full bg-blue-500/30 animate-ping -top-2" />
          <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white shadow-[0_0_20px_#3b82f6] flex items-center justify-center text-white text-xs font-bold">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="mt-1 px-2.5 py-0.5 rounded-full bg-blue-600/90 text-[10px] font-bold text-white shadow-md border border-blue-400">
            You ({selectedCity})
          </div>
        </motion.div>

        {/* Dropping Supplier Pins From Sky */}
        {locationFetched &&
          filteredSuppliers.map((sup, idx) => {
            // Calculate pseudo random offset on map canvas
            const angle = (idx * (360 / Math.max(1, filteredSuppliers.length))) * (Math.PI / 180);
            const radius = 110 + (idx % 3) * 35;
            const xOffset = Math.cos(angle) * radius;
            const yOffset = Math.sin(angle) * radius;

            return (
              <motion.div
                key={sup.id}
                initial={{ y: -300, opacity: 0 }}
                animate={{ y: yOffset, x: xOffset, opacity: 1 }}
                transition={{ duration: 0.8, delay: idx * 0.15, type: 'spring' }}
                className="absolute z-20 flex flex-col items-center cursor-pointer group"
                onClick={() => {
                  setActiveSupplier(sup);
                  if (onSelectSupplier) onSelectSupplier(sup);
                }}
                onMouseEnter={() => setHoveredSupplier(sup)}
                onMouseLeave={() => setHoveredSupplier(null)}
              >
                {/* Pin Icon */}
                <div className="relative">
                  {sup.isVerified && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-blue-500 text-white flex items-center justify-center text-[8px] font-bold border border-white z-10 shadow-sm">
                      ✔
                    </div>
                  )}
                  <div className="w-9 h-9 rounded-full bg-neutral-900 border-2 border-amber-400 shadow-[0_0_15px_#f59e0b] overflow-hidden group-hover:scale-125 transition-transform">
                    <img
                      src={sup.photoUrl}
                      alt={sup.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Name Label */}
                <div className="mt-1 px-2 py-0.5 rounded-lg bg-neutral-900/95 border border-amber-500/40 text-[10px] font-bold text-amber-300 shadow-lg whitespace-nowrap flex items-center gap-1">
                  <span>{sup.name.split(' ')[0]}</span>
                  <span className="text-yellow-400 font-mono">⭐{sup.rating}</span>
                </div>
              </motion.div>
            );
          })}

        {/* Map Control Buttons (+ / - / Reset) */}
        <div className="absolute bottom-4 right-4 z-30 flex flex-col gap-2">
          <button
            onClick={() => setZoomLevel((z) => Math.min(1.6, z + 0.2))}
            className="w-9 h-9 bg-neutral-900/90 border border-neutral-700 hover:border-amber-400 rounded-xl flex items-center justify-center text-white hover:text-amber-400 transition-colors cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.2))}
            className="w-9 h-9 bg-neutral-900/90 border border-neutral-700 hover:border-amber-400 rounded-xl flex items-center justify-center text-white hover:text-amber-400 transition-colors cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoomLevel(1)}
            className="w-9 h-9 bg-neutral-900/90 border border-neutral-700 hover:border-amber-400 rounded-xl flex items-center justify-center text-white hover:text-amber-400 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
