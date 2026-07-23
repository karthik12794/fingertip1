import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MessageSquare, HelpCircle, Volume2, VolumeX, ShieldCheck, AlertCircle, LogOut, Laptop, Clock, Search, Archive, Trash2, Key, Maximize, X, Check, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportAndSettingsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { soundEnabled, setSoundEnabled, triggerDynamicIsland, user, logout } = useApp();

  const [activeTab, setActiveTab] = useState<'support' | 'settings' | 'shortcuts' | 'archive'>('support');
  const [volumeLevel, setVolumeLevel] = useState(80);
  const [showInactivityWarning, setShowInactivityWarning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Feature 205: Inactivity Auto Logout Demo Trigger
  const handleTriggerInactivityDemo = () => {
    setShowInactivityWarning(true);
  };

  // Feature 233: Fullscreen Toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-3xl bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-white flex flex-col max-h-[90vh]">
        
        {/* FEATURE 205: INACTIVITY AUTO LOGOUT WARNING POPUP */}
        <AnimatePresence>
          {showInactivityWarning && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="absolute inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-6 text-center"
            >
              <div className="max-w-md space-y-4 p-6 rounded-3xl bg-neutral-900 border border-amber-500/50 shadow-2xl">
                <AlertCircle className="w-12 h-12 text-amber-400 mx-auto animate-bounce" />
                <h3 className="text-xl font-black text-white">Inactivity Warning (Feature 205)</h3>
                <p className="text-xs text-neutral-300">
                  You have been inactive for 30 minutes. You will be automatically logged out in 60 seconds for security.
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setShowInactivityWarning(false);
                      triggerDynamicIsland('Session Renewed 🔑', 'Stayed logged in successfully.');
                    }}
                    className="flex-1 py-3 rounded-2xl bg-amber-500 text-black font-extrabold text-xs cursor-pointer hover:bg-amber-400"
                  >
                    Stay Logged In
                  </button>
                  <button
                    onClick={() => {
                      setShowInactivityWarning(false);
                      logout();
                    }}
                    className="flex-1 py-3 rounded-2xl bg-rose-600 text-white font-extrabold text-xs cursor-pointer hover:bg-rose-500"
                  >
                    Logout Now
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-neutral-900 via-neutral-950 to-black border-b border-neutral-800 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Feature 214, 216 & 221 - Support & Settings</span>
            </div>
            <h2 className="text-xl font-black text-white">Contact Support & Preferences</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="flex bg-neutral-900/80 border-b border-neutral-800 p-2 gap-2 overflow-x-auto">
          {[
            { id: 'support', label: '📞 Contact Support (F216)' },
            { id: 'settings', label: '🔔 Sound & Fullscreen (F214/F233)' },
            { id: 'shortcuts', label: '⌨️ Shortcuts & Security (F205/F221)' },
            { id: 'archive', label: '📦 Archive (F222)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition cursor-pointer ${
                activeTab === tab.id ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* TAB 1: CONTACT SUPPORT & QUICK CONTACT CARDS (Feature 216 & 232) */}
          {activeTab === 'support' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <a
                  href="tel:+911800123456"
                  className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-center space-y-2 transition block cursor-pointer"
                >
                  <Phone className="w-6 h-6 text-amber-400 mx-auto" />
                  <div className="text-xs font-black text-white">Toll-Free Call Support</div>
                  <div className="text-[10px] text-neutral-400">1800-123-456 (24/7)</div>
                </a>

                <a
                  href="mailto:support@fingertip.com"
                  className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-400 text-center space-y-2 transition block cursor-pointer"
                >
                  <Mail className="w-6 h-6 text-blue-400 mx-auto" />
                  <div className="text-xs font-black text-white">Email Ticket Desk</div>
                  <div className="text-[10px] text-neutral-400">support@fingertip.com</div>
                </a>

                <div
                  onClick={() => triggerDynamicIsland('WhatsApp Chat 💬', 'Opening WhatsApp Support Demo Channel')}
                  className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-emerald-400 text-center space-y-2 transition cursor-pointer"
                >
                  <MessageSquare className="w-6 h-6 text-emerald-400 mx-auto" />
                  <div className="text-xs font-black text-white">WhatsApp Live Demo (F232)</div>
                  <div className="text-[10px] text-neutral-400">Click to Chat Live</div>
                </div>
              </div>

              {/* Feature 217: Report Status Tracker */}
              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-2">
                <div className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">
                  Report Ticket Status (Feature 217)
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800">
                  <div className="text-xs font-bold text-white">Ticket #TKT-89012 (Overcharge Dispute)</div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-extrabold uppercase">
                    Resolved ✔
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SOUND SETTINGS & FULLSCREEN TOGGLE (Feature 214 & 233) */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              {/* Sound Controls */}
              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-black text-white">Notification Audio Effects (Feature 214)</div>
                    <div className="text-[10px] text-neutral-400">Play chime when booking status updates</div>
                  </div>
                  <button
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className={`p-3 rounded-xl transition ${soundEnabled ? 'bg-amber-500 text-black' : 'bg-neutral-800 text-neutral-400'}`}
                  >
                    {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-neutral-400">
                    <span>Volume Slider:</span>
                    <span>{volumeLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volumeLevel}
                    onChange={(e) => setVolumeLevel(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Fullscreen Mode (Feature 233) */}
              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-black text-white">Browser Full Screen Mode (Feature 233)</div>
                  <div className="text-[10px] text-neutral-400">Expand app window across monitor</div>
                </div>
                <button
                  onClick={toggleFullscreen}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 text-black font-extrabold text-xs flex items-center gap-1.5 cursor-pointer hover:bg-amber-400 transition"
                >
                  <Maximize className="w-4 h-4" />
                  <span>{isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: KEYBOARD SHORTCUTS & LOGIN ACTIVITY (Feature 206 & 221) */}
          {activeTab === 'shortcuts' && (
            <div className="space-y-4">
              {/* Keyboard Shortcuts Table (Feature 221) */}
              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-2">
                <div className="text-xs font-black text-amber-400 uppercase tracking-wider">Keyboard Shortcuts (Feature 221)</div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800 flex justify-between font-mono">
                    <span className="text-neutral-300">Ctrl + K</span>
                    <span className="text-amber-400">Open Search</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800 flex justify-between font-mono">
                    <span className="text-neutral-300">Ctrl + H</span>
                    <span className="text-amber-400">Go Home</span>
                  </div>
                </div>
              </div>

              {/* Login Activity Log (Feature 206) */}
              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-2">
                <div className="text-xs font-black text-amber-400 uppercase tracking-wider">Recent Login Activity (Feature 206)</div>
                <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-extrabold text-white">Google Chrome on Windows 11</div>
                    <div className="text-[10px] text-neutral-400 font-mono">IP: 182.73.12.90 • Hyderabad, India</div>
                  </div>
                  <div className="text-amber-400 font-mono text-[10px] font-bold">Today, 09:30 AM</div>
                </div>
              </div>

              {/* Demo Auto Logout Trigger Button (Feature 205) */}
              <button
                onClick={handleTriggerInactivityDemo}
                className="w-full py-3 rounded-2xl bg-amber-500/20 border border-amber-500/50 text-amber-300 font-extrabold text-xs hover:bg-amber-500 hover:text-black transition cursor-pointer"
              >
                Test 30-Min Inactivity Auto Logout Warning (Feature 205) ⏱️
              </button>
            </div>
          )}

          {/* TAB 4: NOTIFICATION ARCHIVE (Feature 222) */}
          {activeTab === 'archive' && (
            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 text-center space-y-3">
              <Archive className="w-10 h-10 text-amber-400 mx-auto" />
              <h4 className="text-sm font-black text-white">Notification Archive (Feature 222)</h4>
              <p className="text-xs text-neutral-400">All archived system alerts & promo messages stored securely.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
