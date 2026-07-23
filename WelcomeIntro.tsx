import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Shield,
  ArrowRight,
  Volume2,
  VolumeX,
  Zap,
  CheckCircle2,
  Wrench,
  Droplets,
  Wind,
  Sparkle,
  Utensils,
  Hammer,
  Video,
  Paintbrush,
  Scissors,
  Flame,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const WelcomeIntro: React.FC = () => {
  const { setRole, soundEnabled, setSoundEnabled } = useApp();
  const [step, setStep] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Web Audio Synthesizer for Cinematic Sound FX
  const playCinematicSound = (type: 'spark' | 'door' | 'logo' | 'finish') => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      if (type === 'spark') {
        // High frequency electric zap
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === 'door') {
        // Cinematic sub-bass rumble
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 1.2);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.2);
      } else if (type === 'logo') {
        // Golden synth chime flourish
        const freqs = [523.25, 659.25, 783.99, 1046.5]; // C E G C
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, ctx.currentTime + idx * 0.08);
          gain.gain.setValueAtTime(0.1, ctx.currentTime + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.6);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.08);
          osc.stop(ctx.currentTime + idx * 0.08 + 0.6);
        });
      } else if (type === 'finish') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      }
    } catch {
      // Audio context ignored if blocked
    }
  };

  // Canvas Gold Particle System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      pulse: number;
    }> = Array.from({ length: 70 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 3 + 1,
      speedY: -(Math.random() * 0.8 + 0.2),
      speedX: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.8 + 0.2,
      pulse: Math.random() * 0.05 + 0.01,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity += Math.sin(Date.now() * 0.003 + p.x) * 0.01;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 158, 11, ${Math.max(0.1, Math.min(1, p.opacity))})`;
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = '#f59e0b';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Video Animation Step Sequences
  useEffect(() => {
    // 0s: Particle Space & Marble Wall
    // 1.0s: Electric Arcs & Door Crackle
    const t1 = setTimeout(() => {
      setStep(1);
      playCinematicSound('spark');
    }, 1000);

    // 2.2s: Door Opens, Light Surges, Cityscape & Holograms appear
    const t2 = setTimeout(() => {
      setStep(2);
      playCinematicSound('door');
    }, 2200);

    // 4.2s: 3D Golden Hexagon Logo & HOMEEASE Text reveal
    const t3 = setTimeout(() => {
      setStep(3);
      playCinematicSound('logo');
    }, 4200);

    // 6.2s: Golden Ring "Loading..." starts percentage bar
    const t4 = setTimeout(() => {
      setStep(4);
    }, 6200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [soundEnabled]);

  // Loading Counter Progress
  useEffect(() => {
    if (step >= 4) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            playCinematicSound('finish');
            setTimeout(() => {
              setRole('role_select');
            }, 600);
            return 100;
          }
          return prev + 5;
        });
      }, 70);
      return () => clearInterval(interval);
    }
  }, [step, setRole]);

  // Holographic Services Node Data
  const holoServices = [
    { name: 'Electrician', icon: Zap, angle: 0 },
    { name: 'Plumber', icon: Droplets, angle: 36 },
    { name: 'AC Repair', icon: Wind, angle: 72 },
    { name: 'Cleaning', icon: Sparkle, angle: 108 },
    { name: 'Home Cook', icon: Utensils, angle: 144 },
    { name: 'Carpenter', icon: Hammer, angle: 180 },
    { name: 'CCTV Security', icon: Video, angle: 216 },
    { name: 'Painting', icon: Paintbrush, angle: 252 },
    { name: 'Beautician', icon: Scissors, angle: 288 },
    { name: 'Pest Control', icon: Flame, angle: 324 },
  ];

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center justify-center text-white select-none">
      {/* Dynamic Gold Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Radial Gold Glow Atmosphere */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.18)_0%,rgba(0,0,0,0.95)_80%)]" />

      {/* Top Header Actions (Skip & Sound Controls) */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-3">
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-3 rounded-full bg-neutral-900/80 border border-amber-500/30 text-amber-400 hover:bg-neutral-800 transition cursor-pointer backdrop-blur-md shadow-lg"
          title={soundEnabled ? 'Mute Intro Sound' : 'Enable Intro Sound'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-zinc-500" />}
        </button>

        <button
          onClick={() => setRole('role_select')}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-extrabold text-xs shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:brightness-110 transition cursor-pointer"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* MAIN CINEMATIC STAGE */}
      <div className="relative z-10 w-full max-w-5xl h-full flex flex-col items-center justify-center px-4 text-center">
        
        {/* PHASE 1 & 2: LUXURY MARBLE WALL & 3D ELECTRIC DOOR */}
        <div className="relative w-full max-w-lg h-80 sm:h-96 flex items-center justify-center perspective-[1200px]">
          
          {/* Wall Sconce Lights */}
          <div className="absolute left-2 sm:-left-12 top-1/4 z-20 flex flex-col items-center">
            <div className="w-3 h-16 bg-gradient-to-b from-amber-300 to-amber-600 rounded-full shadow-[0_0_25px_#f59e0b] animate-pulse" />
            <div className="w-8 h-2 bg-amber-500 rounded-full mt-1" />
          </div>
          <div className="absolute right-2 sm:-right-12 top-1/4 z-20 flex flex-col items-center">
            <div className="w-3 h-16 bg-gradient-to-b from-amber-300 to-amber-600 rounded-full shadow-[0_0_25px_#f59e0b] animate-pulse" />
            <div className="w-8 h-2 bg-amber-500 rounded-full mt-1" />
          </div>

          {/* Marble Wall Frame Surround */}
          <div className="relative w-64 sm:w-80 h-full rounded-2xl border-4 border-amber-500/40 bg-zinc-950/90 shadow-[0_0_60px_rgba(245,158,11,0.3)] overflow-hidden flex items-center justify-center backdrop-blur-2xl">
            
            {/* Blinding Light Burst From Behind Door */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-400 filter blur-xl z-10"
              animate={{
                opacity: step >= 2 ? [0, 1, 0.8] : 0,
                scale: step >= 2 ? [0.8, 1.3, 1] : 0.8,
              }}
              transition={{ duration: 1.5 }}
            />

            {/* Electric Arcs SVG overlay on door seam */}
            {step === 1 && (
              <svg className="absolute inset-0 w-full h-full z-30 pointer-events-none">
                <motion.path
                  d="M 128,0 L 128,80 L 135,120 L 120,180 L 128,240 L 128,320"
                  fill="none"
                  stroke="#facc15"
                  strokeWidth="3"
                  strokeDasharray="10 5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: [0, 1, 0.3, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="filter drop-shadow-[0_0_12px_#f59e0b]"
                />
              </svg>
            )}

            {/* Left Door Leaf */}
            <motion.div
              className="absolute top-0 left-0 w-1/2 h-full bg-zinc-900 border-r border-amber-500/60 z-20 flex items-center justify-end pr-2 shadow-2xl"
              style={{ transformOrigin: 'left center' }}
              animate={
                step >= 2
                  ? { rotateY: -115, x: -30, opacity: 0.1 }
                  : { rotateY: 0, x: 0, opacity: 1 }
              }
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Marble Veins & Gold Panel Moulding */}
              <div className="absolute inset-2 border border-amber-500/30 rounded-lg pointer-events-none" />
              <div className="w-2 h-14 bg-gradient-to-b from-amber-300 via-yellow-400 to-amber-600 rounded-full shadow-[0_0_10px_#f59e0b]" />
            </motion.div>

            {/* Right Door Leaf */}
            <motion.div
              className="absolute top-0 right-0 w-1/2 h-full bg-zinc-900 border-l border-amber-500/60 z-20 flex items-center justify-start pl-2 shadow-2xl"
              style={{ transformOrigin: 'right center' }}
              animate={
                step >= 2
                  ? { rotateY: 115, x: 30, opacity: 0.1 }
                  : { rotateY: 0, x: 0, opacity: 1 }
              }
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Marble Veins & Gold Panel Moulding */}
              <div className="absolute inset-2 border border-amber-500/30 rounded-lg pointer-events-none" />
              <div className="w-2 h-14 bg-gradient-to-b from-amber-300 via-yellow-400 to-amber-600 rounded-full shadow-[0_0_10px_#f59e0b]" />
            </motion.div>

            {/* PHASE 3 & 4: HOLOGRAPHIC CITY & 3D GOLD EMBLEM REVEAL */}
            <AnimatePresence>
              {step >= 2 && (
                <motion.div
                  initial={{ scale: 0.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.2, type: 'spring', damping: 14 }}
                  className="relative z-30 flex flex-col items-center justify-center p-2"
                >
                  {/* Floating Holographic Service Category Orbit Ring */}
                  {step >= 2 && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      {holoServices.map((srv, idx) => {
                        const radius = 130;
                        const rad = (srv.angle * Math.PI) / 180;
                        const x = Math.cos(rad) * radius;
                        const y = Math.sin(rad) * radius;
                        const IconComp = srv.icon;

                        return (
                          <motion.div
                            key={srv.name}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{
                              scale: [0, 1.1, 1],
                              opacity: [0, 0.9, 0.7],
                              x,
                              y,
                            }}
                            transition={{
                              duration: 0.8,
                              delay: idx * 0.08,
                            }}
                            className="absolute p-2 rounded-xl bg-black/80 border border-amber-400/60 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.5)] backdrop-blur-md flex items-center gap-1 text-[9px] font-bold"
                          >
                            <IconComp className="w-3.5 h-3.5 text-amber-400" />
                          </motion.div>
                        );
                      })}
                    </div>
                  )}

                  {/* 3D Golden Hexagonal Logo Emblem */}
                  {step >= 3 && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 1, type: 'spring', damping: 10 }}
                      className="relative w-28 h-28 flex items-center justify-center my-2"
                    >
                      {/* Gold Particles Explosion Burst Background */}
                      <div className="absolute inset-0 bg-amber-400/30 rounded-3xl rotate-45 border-2 border-amber-300 shadow-[0_0_40px_#f59e0b] animate-pulse" />
                      <div className="absolute inset-2 bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-700 rounded-2xl rotate-12 opacity-80" />
                      
                      <div className="relative z-10 p-5 bg-black/90 rounded-2xl border-2 border-amber-400 shadow-2xl flex items-center justify-center">
                        <Shield className="w-12 h-12 text-amber-400 filter drop-shadow-[0_0_15px_#f59e0b]" />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* PHASE 4: TYPOGRAPHY & TAGLINE */}
        <AnimatePresence>
          {step >= 3 && (
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-6 space-y-2 z-30 max-w-2xl"
            >
              <div className="text-amber-400 font-extrabold tracking-[0.3em] text-xs sm:text-sm uppercase flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
                <span>WELCOME TO</span>
                <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-yellow-300 to-amber-500 drop-shadow-[0_5px_15px_rgba(245,158,11,0.4)]">
                HOMEEASE
              </h1>

              <p className="text-amber-200/90 text-sm sm:text-lg font-medium tracking-wide">
                A Smart Way to Book Trusted Home Services
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PHASE 5: GOLDEN LOADING RING & PERCENTAGE BAR */}
        <AnimatePresence>
          {step >= 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 flex flex-col items-center space-y-4 z-30"
            >
              {/* Golden Ring Spinner */}
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-amber-500/20" />
                <div className="absolute inset-0 rounded-full border-4 border-t-amber-400 border-r-amber-400 border-b-transparent border-l-transparent animate-spin shadow-[0_0_15px_#f59e0b]" />
                <div className="text-[10px] font-mono font-bold text-amber-300">{progress}%</div>
              </div>

              {/* Loading Bar */}
              <div className="w-64 sm:w-80 h-2 bg-zinc-900 rounded-full overflow-hidden border border-amber-500/40 p-0.5 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-600 via-yellow-400 to-amber-300 rounded-full shadow-[0_0_12px_#facc15]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-amber-300/90 tracking-widest uppercase animate-pulse">
                <span>Loading Services...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
