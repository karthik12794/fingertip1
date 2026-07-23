import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Search,
  Mic,
  Bell,
  User,
  Sun,
  Moon,
  Globe,
  Wallet,
  Sparkles,
  HelpCircle,
  LogOut,
  ArrowRightLeft,
  Gift,
  Scale,
  MapPin,
  Volume2,
  VolumeX,
  Award,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Language } from '../../types';

interface Props {
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onOpenNotifications: () => void;
}

export const Header: React.FC<Props> = ({
  onOpenAuth,
  onOpenProfile,
  onOpenNotifications,
}) => {
  const {
    role,
    setRole,
    theme,
    setTheme,
    language,
    setLanguage,
    user,
    notifications,
    setIsVoiceSearchOpen,
    setIsHelpOpen,
    setIsWheelOpen,
    setIsComparisonOpen,
    comparedSuppliers,
    setIsMapOpen,
    selectedCity,
    soundEnabled,
    setSoundEnabled,
    triggerRoleSwitchWithExitAnimation,
    setCelebrationModalData,
    t,
  } = useApp();

  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-40 w-full bg-neutral-950/90 border-b border-amber-500/20 backdrop-blur-xl px-4 sm:px-8 py-2.5 text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <div
          onClick={() => triggerRoleSwitchWithExitAnimation('user')}
          className="flex items-center gap-2.5 cursor-pointer group shrink-0"
        >
          <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform shadow-[0_0_15px_#f59e0b]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="font-black text-lg tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500">
              FingerTip
            </div>
            <div className="text-[9px] text-amber-400/80 tracking-widest font-semibold uppercase">
              HomeEase Portal
            </div>
          </div>
        </div>

        {/* Location Selector (Feature 72 & 73) */}
        <button
          onClick={() => setIsMapOpen(true)}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-xs text-amber-300 font-bold transition cursor-pointer"
        >
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <span>{selectedCity}</span>
        </button>

        {/* Search & Actions Bar */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Daily Wheel Button (Feature 56) */}
          <button
            onClick={() => setIsWheelOpen(true)}
            className="px-3 py-1.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(245,158,11,0.4)] hover:brightness-110 transition cursor-pointer"
          >
            <Gift className="w-3.5 h-3.5 animate-bounce" />
            <span className="hidden sm:inline">Spin Wheel 🎡</span>
          </button>

          {/* Service Comparison Button (Feature 71) */}
          <button
            onClick={() => setIsComparisonOpen(true)}
            className="relative p-2.5 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-amber-400 transition cursor-pointer"
            title="Compare Suppliers ⚖️"
          >
            <Scale className="w-4 h-4" />
            {comparedSuppliers.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 text-black text-[9px] font-extrabold flex items-center justify-center">
                {comparedSuppliers.length}
              </span>
            )}
          </button>

          {/* Loyalty Points Badge (Feature 63) */}
          {user && (
            <button
              onClick={() =>
                setCelebrationModalData({
                  title: 'Customer Loyalty Points 👑',
                  subtitle: `You have ${user.loyaltyPoints} points! Earn 100 points on every booking and redeem them for direct FingerTip Wallet Cash.`,
                  icon: '👑',
                })
              }
              className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold cursor-pointer hover:bg-amber-500/20 transition"
            >
              <Award className="w-3.5 h-3.5 text-yellow-400" />
              <span>{user.loyaltyPoints} pts</span>
            </button>
          )}

          {/* Voice Search Mic Button */}
          <button
            onClick={() => setIsVoiceSearchOpen(true)}
            className="p-2.5 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-amber-400 transition cursor-pointer"
            title="Voice Assistant 🎙️"
          >
            <Mic className="w-4 h-4" />
          </button>

          {/* Voice Speech Sound Toggle (Feature 84) */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2.5 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-amber-400 transition cursor-pointer hidden sm:block"
            title={soundEnabled ? 'Speech Voice Enabled' : 'Muted'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-zinc-500" />}
          </button>

          {/* Language Selector */}
          <div className="relative hidden sm:flex items-center bg-neutral-900 border border-neutral-800 rounded-2xl px-2 py-1">
            <Globe className="w-3.5 h-3.5 text-amber-400 mr-1" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent text-xs text-white outline-none cursor-pointer font-bold"
            >
              <option value="en" className="bg-neutral-900 text-white">EN</option>
              <option value="te" className="bg-neutral-900 text-white">తెలుగు</option>
              <option value="hi" className="bg-neutral-900 text-white">हिन्दी</option>
            </select>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2.5 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-amber-400 transition cursor-pointer"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-amber-500" />}
          </button>

          {/* Notifications Bell */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2.5 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-amber-400 transition cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-extrabold flex items-center justify-center animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Help Center */}
          <button
            onClick={() => setIsHelpOpen(true)}
            className="p-2.5 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-neutral-300 hover:text-amber-400 transition cursor-pointer hidden xl:block"
            title="Help Center"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* Profile Button */}
          {user ? (
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 p-1.5 pl-2.5 rounded-2xl bg-neutral-900 border border-amber-500/30 hover:border-amber-400 transition cursor-pointer"
            >
              <span className="text-xs font-bold text-amber-300 hidden md:inline">
                {user.name.split(' ')[0]}
              </span>
              <img
                src={user.photoUrl}
                alt={user.name}
                className="w-7 h-7 rounded-xl object-cover border border-amber-400"
              />
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-extrabold text-xs shadow-md cursor-pointer"
            >
              Sign In
            </button>
          )}

          {/* Switch Role Button */}
          <div className="relative">
            <button
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="px-2.5 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20 text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <ArrowRightLeft className="w-3.5 h-3.5" />
              <span className="hidden lg:inline capitalize">{role}</span>
            </button>

            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-52 bg-neutral-900 border border-amber-500/30 rounded-2xl p-2 shadow-2xl z-50 text-xs">
                <button
                  onClick={() => {
                    triggerRoleSwitchWithExitAnimation('user');
                    setShowRoleDropdown(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-neutral-800 text-white font-semibold"
                >
                  👤 User / Customer Panel
                </button>
                <button
                  onClick={() => {
                    triggerRoleSwitchWithExitAnimation('supplier');
                    setShowRoleDropdown(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-neutral-800 text-white font-semibold"
                >
                  🔧 Supplier Partner Panel
                </button>
                <button
                  onClick={() => {
                    triggerRoleSwitchWithExitAnimation('admin');
                    setShowRoleDropdown(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-neutral-800 text-rose-400 font-semibold"
                >
                  🛡️ Admin Control Panel
                </button>

                <div className="my-1 border-t border-neutral-800" />

                <button
                  onClick={() => {
                    setRole('welcome');
                    setShowRoleDropdown(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-neutral-800 text-amber-400 font-extrabold flex items-center gap-2"
                >
                  🎬 Replay Cinematic Intro
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

