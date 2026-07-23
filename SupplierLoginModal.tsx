import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Wrench, User, Phone, Briefcase, MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SERVICE_CATEGORIES_LIST } from '../../data/mockData';
import { ServiceCategory, SupplierProfile } from '../../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const SupplierLoginModal: React.FC<Props> = ({ isOpen, onClose, onSuccess }) => {
  const { setRole, suppliers, setSuppliers, triggerConfetti, addNotification } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Register fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('5');
  const [category, setCategory] = useState<ServiceCategory>('Plumber');
  const [stateName, setStateName] = useState('Telangana');
  const [cityName, setCityName] = useState('Hyderabad');
  const [address, setAddress] = useState('');
  const [hourlyRate, setHourlyRate] = useState('350');

  const handleQuickLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setRole('supplier');
    triggerConfetti();
    addNotification({
      title: 'Supplier Portal Active',
      message: 'Logged in as Service Partner.',
      type: 'system',
    });
    onSuccess();
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address) return;

    const newSupplier: SupplierProfile = {
      id: `sup-${Date.now()}`,
      name,
      phone: `+91 ${phone}`,
      photoUrl: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80',
      age: 30,
      experienceYears: parseInt(experience) || 3,
      rating: 5.0,
      totalReviews: 1,
      category,
      state: stateName,
      city: cityName,
      address,
      hourlyRate: parseInt(hourlyRate) || 300,
      isVerified: true, // Visible in User panel after completion
      status: 'Available',
      level: 'Level 1',
      lat: 17.4200,
      lng: 78.4400,
      distanceKm: 1.0,
      badges: ['Newly Joined Partner', 'Verified Pro'],
    };

    setSuppliers((prev) => [newSupplier, ...prev]);
    triggerConfetti();
    addNotification({
      title: 'Partner Registration Complete! 🎉',
      message: `${name}, your profile is now live in the User panel.`,
      type: 'system',
    });
    setRole('supplier');
    onSuccess();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-lg bg-neutral-900 border border-blue-500/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(59,130,246,0.2)] text-white max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-white"
        >
          ✕
        </button>

        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-3">
            <Wrench className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-white">Supplier Service Partner Portal</h3>
          <p className="text-xs text-neutral-400 mt-1">
            Offer home repair services & earn instant payments.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-neutral-950 p-1 rounded-2xl border border-neutral-800 mb-6">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
              mode === 'login'
                ? 'bg-blue-500 text-white shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Partner Login
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
              mode === 'register'
                ? 'bg-blue-500 text-white shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Add New Partner Profile
          </button>
        </div>

        {mode === 'login' ? (
          <form onSubmit={handleQuickLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Select Existing Partner Profile
              </label>
              <select className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-sm focus:border-blue-400 outline-none text-white">
                {suppliers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.category} - {s.city})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Launch Supplier Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ramesh Varma"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm focus:border-blue-400 outline-none text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-sm focus:border-blue-400 outline-none text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Experience (Years)
                </label>
                <input
                  type="number"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-sm focus:border-blue-400 outline-none text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Primary Skill
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ServiceCategory)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-sm focus:border-blue-400 outline-none text-white"
                >
                  {SERVICE_CATEGORIES_LIST.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1">
                  Hourly Rate (₹)
                </label>
                <input
                  type="number"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-sm focus:border-blue-400 outline-none text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-300 mb-1">
                Address / Area
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Hitech City Road, Hyderabad"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2 text-sm focus:border-blue-400 outline-none text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Save & Publish Profile</span>
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};
