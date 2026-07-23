import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DollarSign, ShieldAlert, Sparkles, Sliders, CheckCircle2, TrendingUp, Lightbulb, Zap, Droplets, Paintbrush, ArrowRight, Activity } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AIPriceAndBudgetMeter: React.FC = () => {
  const { setSelectedCategory, triggerDynamicIsland, suppliers, selectedCity } = useApp();

  // AI Price Estimator State (Feature 98)
  const [selectedIssue, setSelectedIssue] = useState('pipe_leakage');
  
  const ISSUES = [
    { id: 'pipe_leakage', name: 'Bathroom Pipe Leakage', cat: 'Plumber', costMin: 350, costMax: 500, time: '30 mins' },
    { id: 'ac_cleaning', name: 'AC Jet Wash Cleaning', cat: 'AC Repair', costMin: 499, costMax: 799, time: '45 mins' },
    { id: 'short_circuit', name: 'Electric Short Circuit Fix', cat: 'Electrician', costMin: 250, costMax: 400, time: '20 mins' },
    { id: 'wall_seepage', name: 'Wall Seepage & Paint Touchup', cat: 'Painter', costMin: 800, costMax: 1500, time: '2 hours' },
    { id: 'termite_spray', name: 'Full Home Termite Spray', cat: 'Pest Control', costMin: 1200, costMax: 2000, time: '1 hour' },
  ];

  const currentIssueObj = ISSUES.find((i) => i.id === selectedIssue) || ISSUES[0];

  // Smart Budget Meter State (Feature 99)
  const [budgetLimit, setBudgetLimit] = useState<number>(600);

  // Filter suppliers within budget
  const budgetMatchingSuppliers = suppliers.filter((s) => s.hourlyRate <= budgetLimit);

  // Home Health Score Data (Feature 100)
  const healthScores = [
    { name: 'Electrical Wiring', score: 90, color: 'bg-emerald-500', icon: Zap, cat: 'Electrician' },
    { name: 'Water Plumbing', score: 80, color: 'bg-blue-500', icon: Droplets, cat: 'Plumber' },
    { name: 'Wall Interior Paint', score: 65, color: 'bg-amber-500', icon: Paintbrush, cat: 'Painter' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* COLUMN 1: AI PRICE ESTIMATOR (Feature 98) */}
      <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 text-white space-y-4 shadow-xl backdrop-blur-md flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Feature 98 - AI Price Estimator</span>
          </div>
          <h3 className="text-lg font-black text-white">Smart Repair Cost Calculator</h3>
          <p className="text-xs text-neutral-400">Select home repair problem to calculate fair cost</p>

          {/* Select Issue */}
          <div className="mt-4 space-y-2">
            <label className="text-xs font-bold text-neutral-300">Select Repair Issue:</label>
            <select
              value={selectedIssue}
              onChange={(e) => setSelectedIssue(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-2xl px-3.5 py-2.5 text-xs text-amber-300 font-bold outline-none focus:border-amber-400 cursor-pointer"
            >
              {ISSUES.map((iss) => (
                <option key={iss.id} value={iss.id}>
                  {iss.name} ({iss.cat})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Calculated Result Display */}
        <div className="p-4 rounded-2xl bg-neutral-950 border border-amber-500/40 text-center space-y-2">
          <div className="text-[10px] font-mono text-amber-400 font-extrabold uppercase tracking-widest">
            Estimated Service Cost Range
          </div>
          <div className="text-3xl font-black text-amber-400 font-mono">
            ₹{currentIssueObj.costMin} - ₹{currentIssueObj.costMax}
          </div>
          <div className="text-[10px] text-neutral-400 font-medium">
            Est. Work Time: {currentIssueObj.time} • Parts Extra at MRP
          </div>

          <button
            onClick={() => {
              setSelectedCategory(currentIssueObj.cat as any);
              triggerDynamicIsland('Category Selected', `Showing certified ${currentIssueObj.cat} partners`);
            }}
            className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs flex items-center justify-center gap-1 cursor-pointer transition shadow-md mt-2"
          >
            <span>Book {currentIssueObj.cat} Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* COLUMN 2: SMART BUDGET METER (Feature 99) */}
      <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 text-white space-y-4 shadow-xl backdrop-blur-md flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-1">
            <Sliders className="w-3.5 h-3.5" />
            <span>Feature 99 - Smart Budget Meter</span>
          </div>
          <h3 className="text-lg font-black text-white">Filter Partners by Budget</h3>
          <p className="text-xs text-neutral-400">Set maximum budget to view suitable suppliers</p>

          {/* Budget Range Slider */}
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-neutral-400">Your Max Budget:</span>
              <span className="text-emerald-400 font-mono text-base">₹{budgetLimit} / hr</span>
            </div>
            <input
              type="range"
              min="200"
              max="1500"
              step="50"
              value={budgetLimit}
              onChange={(e) => setBudgetLimit(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Suitable Partners Counter */}
        <div className="p-4 rounded-2xl bg-neutral-950 border border-emerald-500/40 text-center space-y-2">
          <div className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest">
            Suitable Budget Partners
          </div>
          <div className="text-3xl font-black text-emerald-400">
            {budgetMatchingSuppliers.length} Partners
          </div>
          <p className="text-[10px] text-neutral-400 font-medium">
            Available in {selectedCity} under ₹{budgetLimit}/hr
          </p>
        </div>
      </div>

      {/* COLUMN 3: HOME HEALTH SCORE & DAILY QUOTE (Feature 100 & 101) */}
      <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 text-white space-y-4 shadow-xl backdrop-blur-md flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-widest mb-1">
            <Activity className="w-3.5 h-3.5" />
            <span>Feature 100 - Home Health Score</span>
          </div>
          <h3 className="text-lg font-black text-white">Home Maintenance Diagnostic</h3>

          {/* Health Score Bars */}
          <div className="mt-3 space-y-3">
            {healthScores.map((hs) => {
              const IconComp = hs.icon;
              return (
                <div key={hs.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="flex items-center gap-1.5 text-neutral-300">
                      <IconComp className="w-3.5 h-3.5 text-amber-400" />
                      <span>{hs.name}</span>
                    </span>
                    <span className="text-amber-400 font-mono">{hs.score}%</span>
                  </div>
                  <div className="w-full h-2 bg-neutral-950 rounded-full overflow-hidden p-0.5 border border-neutral-800">
                    <div className={`h-full ${hs.color} rounded-full`} style={{ width: `${hs.score}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Feature 101: Daily Quote */}
        <div className="p-3 rounded-2xl bg-neutral-950 border border-neutral-800 text-center space-y-1">
          <div className="flex items-center justify-center gap-1 text-[10px] font-mono text-amber-400 uppercase font-extrabold">
            <Lightbulb className="w-3 h-3 text-amber-400" />
            <span>Daily Maintenance Quote</span>
          </div>
          <p className="text-xs font-extrabold text-neutral-200 italic">
            "Small Repairs Today, Big Savings Tomorrow."
          </p>
        </div>
      </div>
    </div>
  );
};
