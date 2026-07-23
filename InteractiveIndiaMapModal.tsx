import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { STATES_AND_CITIES } from '../../data/mockData';
import { X, MapPin, Check, Heart, Star } from 'lucide-react';

export const InteractiveIndiaMapModal: React.FC = () => {
  const {
    isMapOpen,
    setIsMapOpen,
    selectedState,
    setSelectedState,
    selectedCity,
    setSelectedCity,
    triggerDynamicIsland,
    user,
  } = useApp();

  if (!isMapOpen) return null;

  const FAVORITE_CITIES = user?.favoriteCities || ['Hyderabad', 'Vijayawada', 'Vizag', 'Warangal', 'Tirupati'];

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-zinc-900 border border-amber-500/30 rounded-3xl p-6 max-w-3xl w-full text-white shadow-2xl relative max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={() => setIsMapOpen(false)}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-full hover:bg-zinc-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black text-amber-400 uppercase">
              Interactive Regional Map & City Selector
            </h2>
            <p className="text-xs text-zinc-400">
              Select your region or pick from favorite quick cities.
            </p>
          </div>
        </div>

        {/* Favorite Cities Chips */}
        <div className="mb-6 bg-zinc-950/80 border border-zinc-800 rounded-2xl p-4">
          <span className="text-xs font-bold text-amber-300 uppercase flex items-center gap-1.5 mb-2.5">
            <Heart className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            Quick Favorite Cities
          </span>
          <div className="flex flex-wrap gap-2">
            {FAVORITE_CITIES.map((city) => (
              <button
                key={city}
                onClick={() => {
                  setSelectedCity(city);
                  triggerDynamicIsland('City Changed 📍', `Switched location to ${city}`);
                  setIsMapOpen(false);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  selectedCity === city
                    ? 'bg-amber-500 text-black shadow-md'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300'
                }`}
              >
                <MapPin className="w-3 h-3" />
                {city}
                {selectedCity === city && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </button>
            ))}
          </div>
        </div>

        {/* State Selection Grid */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
            Select State & District
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(STATES_AND_CITIES).map(([stName, cities]) => (
              <div
                key={stName}
                onClick={() => setSelectedState(stName)}
                className={`p-4 rounded-2xl border transition cursor-pointer ${
                  selectedState === stName
                    ? 'bg-amber-500/10 border-amber-500/60 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                    : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <h4 className="font-extrabold text-sm text-white mb-2 flex items-center justify-between">
                  <span>🗺️ {stName}</span>
                  {selectedState === stName && (
                    <span className="text-[10px] bg-amber-500 text-black px-2 py-0.5 rounded-full font-black">
                      ACTIVE
                    </span>
                  )}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {cities.map((ct) => (
                    <button
                      key={ct}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedState(stName);
                        setSelectedCity(ct);
                        triggerDynamicIsland('Location Updated 📍', `${ct}, ${stName}`);
                        setIsMapOpen(false);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                        selectedCity === ct
                          ? 'bg-amber-400 text-black font-bold'
                          : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                      }`}
                    >
                      {ct}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
