import React, { useState } from 'react';

interface BeforeAfterSliderProps {
  beforeImg: string;
  afterImg: string;
  title: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImg,
  afterImg,
  title,
}) => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  return (
    <div className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl p-3 shadow-md">
      <h4 className="text-xs font-bold text-amber-400 mb-2">{title}</h4>
      <div className="relative w-full h-48 sm:h-56 rounded-xl overflow-hidden select-none">
        {/* After Image (Background) */}
        <img
          src={afterImg}
          alt="After Repair"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-emerald-500/90 text-black text-[10px] font-black px-2 py-0.5 rounded-full z-10 shadow">
          AFTER REPAIR
        </div>

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={beforeImg}
            alt="Before Repair"
            className="w-full h-full object-cover max-w-none"
            style={{ width: '100%', height: '100%' }}
          />
          <div className="absolute top-2 left-2 bg-red-500/90 text-white text-[10px] font-black px-2 py-0.5 rounded-full z-10 shadow">
            BEFORE REPAIR
          </div>
        </div>

        {/* Divider Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-amber-400 cursor-ew-resize z-20 shadow-[0_0_10px_rgba(245,158,11,0.8)]"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 bg-amber-400 rounded-full flex items-center justify-center text-black font-extrabold text-[10px] shadow-lg">
            ↔
          </div>
        </div>

        {/* Hidden Range Input */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderPos}
          onChange={handleSliderChange}
          className="absolute inset-0 opacity-0 cursor-ew-resize z-30 w-full h-full"
        />
      </div>
      <p className="text-[10px] text-zinc-500 text-center mt-1.5">
        ← Drag handle left / right to compare before & after repair →
      </p>
    </div>
  );
};
