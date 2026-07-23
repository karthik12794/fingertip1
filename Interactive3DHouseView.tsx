import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Sparkles, Wrench, Droplets, Paintbrush, Utensils, Wind, Flame, Tv, ArrowRight, Layers, Eye, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ServiceCategory } from '../../types';

export const Interactive3DHouseView: React.FC = () => {
  const { setSelectedCategory, triggerDynamicIsland } = useApp();
  const [activeRoom, setActiveRoom] = useState<'kitchen' | 'hall' | 'bedroom' | 'bathroom' | 'garden'>('hall');
  const [paintColor, setPaintColor] = useState('#f59e0b');
  const [portalOpenCategory, setPortalOpenCategory] = useState<ServiceCategory | null>(null);

  const rooms = [
    {
      id: 'kitchen',
      name: 'Kitchen & Dining',
      icon: Utensils,
      services: ['RO Service', 'Cook', 'Plumber', 'Fridge Repair'] as ServiceCategory[],
      bgGradient: 'from-amber-950/60 to-yellow-950/40',
      description: 'Water purifier maintenance, modular kitchen repairs & certified home cooks.',
    },
    {
      id: 'hall',
      name: 'Living Room (Hall)',
      icon: Home,
      services: ['AC Repair', 'Painter', 'TV Repair', 'Cleaner'] as ServiceCategory[],
      bgGradient: 'from-blue-950/60 to-indigo-950/40',
      description: 'AC deep jet wash, wall interior painting, smart TV setup & deep cleaning.',
    },
    {
      id: 'bedroom',
      name: 'Master Bedroom',
      icon: Layers,
      services: ['Beautician', 'Carpenter', 'Interior Designer', 'CCTV Installation'] as ServiceCategory[],
      bgGradient: 'from-purple-950/60 to-pink-950/40',
      description: 'Wardrobe carpentry, salon at home, ambient lighting & smart security.',
    },
    {
      id: 'bathroom',
      name: 'Bathroom & Wash',
      icon: Droplets,
      services: ['Plumber', 'Washing Machine Repair', 'Mason'] as ServiceCategory[],
      bgGradient: 'from-cyan-950/60 to-teal-950/40',
      description: 'Pipeline leakage repair, geyser installation, tile fixes & automatic washer service.',
    },
    {
      id: 'garden',
      name: 'Balcony & Garden',
      icon: Flame,
      services: ['Gardener', 'Pest Control', 'General Worker'] as ServiceCategory[],
      bgGradient: 'from-emerald-950/60 to-green-950/40',
      description: 'Lawn landscaping, termites/cockroach pest spray & home maintenance workers.',
    },
  ];

  const currentRoomObj = rooms.find((r) => r.id === activeRoom) || rooms[1];

  const handleOpenPortal = (cat: ServiceCategory) => {
    setPortalOpenCategory(cat);
    setTimeout(() => {
      setSelectedCategory(cat);
      triggerDynamicIsland('3D Service Portal Opened 🌀', `Warped to ${cat} suppliers view!`);
      setPortalOpenCategory(null);
    }, 1200);
  };

  return (
    <div className="w-full bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 text-white space-y-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
      
      {/* 3D PORTAL WARP OVERLAY (Feature 176) */}
      <AnimatePresence>
        {portalOpenCategory && (
          <motion.div
            initial={{ opacity: 0, scale: 0.1 }}
            animate={{ opacity: 1, scale: 1.5, rotate: 360 }}
            exit={{ opacity: 0, scale: 2 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 flex items-center justify-center pointer-events-none"
          >
            <div className="text-center text-black font-black space-y-2">
              <RefreshCw className="w-20 h-20 animate-spin mx-auto text-black" />
              <h2 className="text-4xl tracking-widest uppercase">OPENING 3D PORTAL...</h2>
              <p className="text-lg font-mono">Warping to {portalOpenCategory} Partners</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Feature 95, 143 & 151 - Interactive 3D House</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">Click Room to Book Home Repairs</h2>
          <p className="text-xs text-neutral-400">Interactive isometric house map & 3D room wall color previewer</p>
        </div>

        {/* Room Paint Color Swatch (Feature 151) */}
        <div className="flex items-center gap-2 bg-neutral-950 p-2 rounded-2xl border border-neutral-800">
          <Paintbrush className="w-4 h-4 text-amber-400" />
          <span className="text-[10px] font-bold uppercase text-neutral-400">3D Wall Paint Tester:</span>
          {['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6'].map((c) => (
            <button
              key={c}
              onClick={() => setPaintColor(c)}
              className={`w-5 h-5 rounded-full transition transform hover:scale-125 border-2 ${paintColor === c ? 'border-white scale-110 shadow-md' : 'border-transparent'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      {/* ISOMETRIC ROOM SELECTOR TABS */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {rooms.map((rm) => {
          const IconComp = rm.icon;
          const isActive = activeRoom === rm.id;
          return (
            <button
              key={rm.id}
              onClick={() => setActiveRoom(rm.id as any)}
              className={`p-4 rounded-2xl border transition-all text-left flex flex-col justify-between gap-3 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-br from-amber-500/20 to-yellow-500/10 border-amber-400 text-white shadow-xl shadow-amber-500/10 scale-102'
                  : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-xl ${isActive ? 'bg-amber-500 text-black' : 'bg-neutral-900 text-amber-400'}`}>
                  <IconComp className="w-5 h-5" />
                </div>
                {isActive && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />}
              </div>
              <div>
                <div className="text-xs font-black">{rm.name}</div>
                <div className="text-[10px] text-neutral-500 font-bold">{rm.services.length} Services</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* 3D ROOM PREVIEW DISPLAY CANVAS */}
      <div
        className={`p-6 rounded-3xl bg-gradient-to-br ${currentRoomObj.bgGradient} border border-amber-500/30 relative min-h-[220px] flex flex-col justify-between overflow-hidden transition-all duration-500`}
      >
        {/* Animated Room Wall Paint Color Overlay */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none transition-colors duration-700"
          style={{ backgroundColor: paintColor }}
        />

        {/* Room Header Info */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <h3 className="text-lg font-black text-amber-300 flex items-center gap-2">
              <span>{currentRoomObj.name}</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-black/40 text-amber-400 border border-amber-400/30">
                Wall Color: {paintColor}
              </span>
            </h3>
            <p className="text-xs text-neutral-300 font-medium">{currentRoomObj.description}</p>
          </div>
        </div>

        {/* FEATURE 95: 3D ROTATING SERVICE CUBES GRID */}
        <div className="relative z-10 my-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {currentRoomObj.services.map((srv, idx) => (
            <motion.div
              key={srv}
              whileHover={{ rotateY: 15, rotateX: -10, scale: 1.05 }}
              className="perspective-[800px]"
            >
              <div className="p-4 rounded-2xl bg-black/80 border border-amber-400/50 hover:border-amber-300 text-white shadow-xl backdrop-blur-md flex flex-col justify-between gap-3 group transition transform">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-amber-400 font-bold">CUBE #{idx + 1}</span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 opacity-0 group-hover:opacity-100 transition" />
                </div>
                <div className="text-sm font-extrabold text-amber-200 group-hover:text-amber-300">
                  {srv}
                </div>
                <button
                  onClick={() => handleOpenPortal(srv)}
                  className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs flex items-center justify-center gap-1 shadow-md cursor-pointer transition"
                >
                  <span>Book in 3D</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
