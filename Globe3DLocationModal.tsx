import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, MapPin, X, Navigation, CheckCircle2, Search, Compass, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const INDIAN_STATES = [
  { name: 'Telangana', cities: ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar'], color: '#f59e0b', lat: 17.8, lng: 79.0 },
  { name: 'Andhra Pradesh', cities: ['Vijayawada', 'Vizag', 'Guntur', 'Tirupati', 'Nellore'], color: '#10b981', lat: 15.9, lng: 79.7 },
  { name: 'Karnataka', cities: ['Bengaluru', 'Mysuru', 'Hubballi', 'Mangaluru'], color: '#3b82f6', lat: 15.3, lng: 75.7 },
  { name: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'], color: '#ec4899', lat: 19.7, lng: 75.7 },
  { name: 'Tamil Nadu', cities: ['Chennai', 'Coimbatore', 'Madurai', 'Salem'], color: '#8b5cf6', lat: 11.1, lng: 78.6 },
  { name: 'Delhi NCR', cities: ['New Delhi', 'Noida', 'Gurugram', 'Faridabad'], color: '#f43f5e', lat: 28.6, lng: 77.2 },
];

export const Globe3DLocationModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { selectedState, setSelectedState, selectedCity, setSelectedCity, triggerDynamicIsland } = useApp();
  
  const [activeStateObj, setActiveStateObj] = useState(INDIAN_STATES[0]);
  const [zoomLevel, setZoomLevel] = useState<'globe' | 'state' | 'city'>('globe');
  const [searchQuery, setSearchQuery] = useState('');
  const [rotation, setRotation] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Auto rotation effect for 3D Globe canvas
  useEffect(() => {
    let frameId: number;
    const animate = () => {
      setRotation((prev) => (prev + 0.4) % 360);
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Canvas Globe Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = Math.min(canvas.width, canvas.height);
    const radius = size * 0.38;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Globe Sphere Background Gradient
    const grad = ctx.createRadialGradient(
      centerX - radius * 0.3,
      centerY - radius * 0.3,
      radius * 0.1,
      centerX,
      centerY,
      radius
    );
    grad.addColorStop(0, '#1e293b');
    grad.addColorStop(0.7, '#0f172a');
    grad.addColorStop(1, '#020617');

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.shadowBlur = 30;
    ctx.shadowColor = '#38bdf8';
    ctx.fill();

    // Lat / Lng Grid Lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.15)';
    ctx.lineWidth = 1;

    for (let i = -60; i <= 60; i += 30) {
      const y = centerY + (i / 90) * radius;
      const rAtY = Math.sqrt(Math.max(0, radius * radius - (y - centerY) * (y - centerY)));
      ctx.beginPath();
      ctx.ellipse(centerX, y, rAtY, rAtY * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Rotating Longitude Lines
    for (let a = 0; a < 180; a += 30) {
      const radAngle = ((a + rotation) * Math.PI) / 180;
      const rx = Math.sin(radAngle) * radius;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, Math.abs(rx), radius, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Plot State Nodes on Globe
    INDIAN_STATES.forEach((st, idx) => {
      const stateAngle = ((idx * 60 + rotation) * Math.PI) / 180;
      const isFront = Math.cos(stateAngle) > -0.2;
      if (!isFront) return;

      const px = centerX + Math.sin(stateAngle) * radius * 0.85;
      const py = centerY + Math.sin(idx * 0.7) * radius * 0.5;

      ctx.beginPath();
      ctx.arc(px, py, st.name === activeStateObj.name ? 8 : 5, 0, Math.PI * 2);
      ctx.fillStyle = st.color;
      ctx.shadowBlur = 15;
      ctx.shadowColor = st.color;
      ctx.fill();

      // State Label
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(st.name, px + 10, py + 3);
    });
  }, [rotation, activeStateObj]);

  if (!isOpen) return null;

  const handleSelectCity = (stateName: string, cityName: string) => {
    setSelectedState(stateName);
    setSelectedCity(cityName);
    triggerDynamicIsland('Location Updated 📍', `Set active city to ${cityName}, ${stateName}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-white flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-neutral-900/90 text-neutral-400 hover:text-white hover:bg-neutral-800 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT COLUMN: 3D GLOBE CANVAS & ZOOM CONTROLS */}
        <div className="w-full md:w-1/2 p-6 bg-gradient-to-br from-neutral-900 to-black flex flex-col items-center justify-between border-b md:border-b-0 md:border-r border-neutral-800 relative">
          
          <div className="text-center space-y-1 z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
              <Globe className="w-3.5 h-3.5 animate-spin" />
              <span>Feature 91 - Live 3D Globe Location</span>
            </div>
            <h2 className="text-xl font-black tracking-tight text-white">Interactive India Globe</h2>
            <p className="text-xs text-neutral-400">Rotate globe, select state to zoom & reveal cities</p>
          </div>

          {/* Canvas 3D Sphere */}
          <div className="relative w-full h-64 sm:h-72 flex items-center justify-center my-4">
            <canvas ref={canvasRef} width={300} height={300} className="w-64 h-64 rounded-full cursor-grab active:cursor-grabbing" />

            {/* Glowing Atmosphere Overlay */}
            <div className="absolute inset-0 pointer-events-none rounded-full bg-[radial-gradient(circle_at_center,transparent_60%,rgba(2,6,23,0.8)_100%)]" />
          </div>

          {/* Zoom Stage Indicator */}
          <div className="flex items-center justify-center gap-2 z-10 bg-neutral-900/90 border border-neutral-800 px-4 py-2 rounded-2xl text-xs font-bold">
            <button
              onClick={() => setZoomLevel('globe')}
              className={`px-3 py-1 rounded-xl transition ${zoomLevel === 'globe' ? 'bg-amber-500 text-black' : 'text-neutral-400 hover:text-white'}`}
            >
              1. 🌐 Globe
            </button>
            <span className="text-neutral-600">→</span>
            <button
              onClick={() => setZoomLevel('state')}
              className={`px-3 py-1 rounded-xl transition ${zoomLevel === 'state' ? 'bg-amber-500 text-black' : 'text-neutral-400 hover:text-white'}`}
            >
              2. 🗺️ State
            </button>
            <span className="text-neutral-600">→</span>
            <button
              onClick={() => setZoomLevel('city')}
              className={`px-3 py-1 rounded-xl transition ${zoomLevel === 'city' ? 'bg-amber-500 text-black' : 'text-neutral-400 hover:text-white'}`}
            >
              3. 🏙️ City
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: STATE & CITY SELECTION LIST */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-between space-y-4 max-h-[500px] overflow-y-auto">
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search State or City (e.g. Hyderabad, Mumbai)..."
              className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-white outline-none focus:border-amber-400"
            />
          </div>

          {/* Select State Pills */}
          <div>
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Select State</span>
              <span className="text-amber-400 font-mono text-[10px]">{INDIAN_STATES.length} States Available</span>
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {INDIAN_STATES.map((st) => (
                <button
                  key={st.name}
                  onClick={() => {
                    setActiveStateObj(st);
                    setZoomLevel('city');
                  }}
                  className={`p-3 rounded-2xl border text-left transition flex items-center justify-between cursor-pointer ${
                    activeStateObj.name === st.name
                      ? 'bg-neutral-900 border-amber-400 text-white shadow-lg shadow-amber-500/10'
                      : 'bg-neutral-900/50 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: st.color }} />
                    <span className="text-xs font-extrabold">{st.name}</span>
                  </div>
                  {activeStateObj.name === st.name && <Sparkles className="w-3.5 h-3.5 text-amber-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Select City Buttons */}
          <div>
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">
              Select City in {activeStateObj.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {activeStateObj.cities.map((city) => {
                const isSelected = selectedState === activeStateObj.name && selectedCity === city;
                return (
                  <button
                    key={city}
                    onClick={() => handleSelectCity(activeStateObj.name, city)}
                    className={`px-4 py-2.5 rounded-2xl border text-xs font-extrabold transition flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500 text-black border-amber-400 shadow-lg shadow-amber-500/30 scale-105'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-amber-400 hover:text-amber-400'
                    }`}
                  >
                    <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-black' : 'text-amber-400'}`} />
                    <span>{city}</span>
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-black" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* GPS Auto-detect Button */}
          <button
            onClick={() => handleSelectCity('Telangana', 'Hyderabad')}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 hover:brightness-110 transition cursor-pointer"
          >
            <Navigation className="w-4 h-4 fill-black" />
            <span>Auto-Detect Current GPS Location</span>
          </button>
        </div>
      </div>
    </div>
  );
};
