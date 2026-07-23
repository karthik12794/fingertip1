import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Zap, Wrench, Sparkles, Shield, Flame, Snowflake } from 'lucide-react';

export const AnimatedWeatherBackground: React.FC = () => {
  const { festivalTheme, weatherAtmosphere, cursorEffectEnabled } = useApp();
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (!cursorEffectEnabled) return;
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [cursorEffectEnabled]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Cursor magnetic glow effect (Feature 82) */}
      {cursorEffectEnabled && (
        <div
          className="fixed w-72 h-72 rounded-full bg-amber-500/10 blur-[90px] transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2"
          style={{ left: mousePos.x, top: mousePos.y }}
        />
      )}

      {/* Weather Atmosphere Layer (Feature 65) */}
      {weatherAtmosphere === 'rain' && (
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-blue-950/20 to-transparent">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-[1px] h-12 bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent animate-pulse"
              style={{
                left: `${(i * 4) + (i % 3)}%`,
                top: `${(i * 17) % 100}%`,
                animationDuration: `${1 + (i % 3) * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}

      {weatherAtmosphere === 'clouds' && (
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-96 h-32 bg-white/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-20 w-80 h-28 bg-blue-300/20 rounded-full blur-3xl" />
        </div>
      )}

      {weatherAtmosphere === 'night' && (
        <div className="absolute inset-0 bg-slate-950/60">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-yellow-200 rounded-full animate-ping"
              style={{
                left: `${(i * 7 + 12) % 100}%`,
                top: `${(i * 11 + 5) % 100}%`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Festival Theme Layer (Feature 81) */}
      {festivalTheme === 'diwali' && (
        <div className="absolute inset-0">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-amber-400 opacity-30 animate-bounce"
              style={{
                left: `${(i * 7) + 3}%`,
                top: `${(i * 13) % 90}%`,
                animationDuration: `${2 + (i % 3)}s`,
              }}
            >
              🪔
            </div>
          ))}
        </div>
      )}

      {festivalTheme === 'christmas' && (
        <div className="absolute inset-0">
          {Array.from({ length: 20 }).map((_, i) => (
            <Snowflake
              key={i}
              className="absolute text-blue-200/30 w-4 h-4 animate-spin"
              style={{
                left: `${(i * 5) + 2}%`,
                top: `${(i * 11) % 90}%`,
                animationDuration: `${5 + (i % 5)}s`,
              }}
            />
          ))}
        </div>
      )}

      {festivalTheme === 'independence' && (
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-500 via-white to-emerald-500" />
      )}

      {/* Floating Service Icons (Feature 60) */}
      <div className="absolute inset-0 opacity-15 dark:opacity-20 flex justify-between px-8 py-20 pointer-events-none">
        <Zap className="w-12 h-12 text-yellow-500 animate-bounce" style={{ animationDuration: '4s' }} />
        <Wrench className="w-10 h-10 text-amber-400 animate-bounce" style={{ animationDuration: '6s' }} />
        <Sparkles className="w-14 h-14 text-yellow-300 animate-bounce" style={{ animationDuration: '5s' }} />
        <Shield className="w-10 h-10 text-emerald-400 animate-bounce" style={{ animationDuration: '7s' }} />
      </div>
    </div>
  );
};
