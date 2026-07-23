import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Activity, Wrench, ShieldCheck, Star } from 'lucide-react';

export const FakeLiveUserCounter: React.FC = () => {
  const [usersOnline, setUsersOnline] = useState(1582);
  const [servicesRunning, setServicesRunning] = useState(287);
  const [workersNearby, setWorkersNearby] = useState(46);

  useEffect(() => {
    const interval = setInterval(() => {
      setUsersOnline((prev) => prev + Math.floor(Math.random() * 5) - 2);
      setServicesRunning((prev) => Math.max(100, prev + Math.floor(Math.random() * 3) - 1));
      setWorkersNearby((prev) => Math.max(30, prev + Math.floor(Math.random() * 3) - 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-gradient-to-r from-amber-500/10 via-yellow-500/15 to-amber-500/10 border-y border-amber-500/20 py-2 px-4 shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around gap-3 text-xs font-semibold text-zinc-300">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <Users className="w-3.5 h-3.5 text-amber-400" />
          <span>
            <strong className="text-amber-300 text-sm font-bold tracking-wider">{usersOnline.toLocaleString()}</strong> Users Online
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span>
            <strong className="text-emerald-300 text-sm font-bold tracking-wider">{servicesRunning}</strong> Services Active
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Wrench className="w-3.5 h-3.5 text-blue-400" />
          <span>
            <strong className="text-blue-300 text-sm font-bold tracking-wider">{workersNearby}</strong> Verified Workers Nearby
          </span>
        </div>
      </div>
    </div>
  );
};

export const AnimatedHomepageStats: React.FC = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-8">
      {[
        { label: 'Happy Customers', val: '10,000+', icon: Users, color: 'text-amber-400' },
        { label: 'Verified Partners', val: '500+', icon: ShieldCheck, color: 'text-emerald-400' },
        { label: 'Service Categories', val: '20+', icon: Wrench, color: 'text-blue-400' },
        { label: 'Satisfaction Rate', val: '99.4%', icon: Star, color: 'text-purple-400' },
      ].map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="bg-zinc-900/60 dark:bg-zinc-900/80 border border-zinc-800 rounded-2xl p-4 text-center hover:border-amber-500/40 hover:shadow-[0_0_20px_rgba(245,158,11,0.15)] transition"
        >
          <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
          <div className="text-xl sm:text-2xl font-black text-white tracking-tight">{stat.val}</div>
          <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
};
