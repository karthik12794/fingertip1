import React from 'react';
import { useApp } from '../../context/AppContext';
import { Zap, ShieldCheck, Heart, MapPin, Phone, Mail, MessageSquare, Award } from 'lucide-react';

export const AnimatedFooter: React.FC = () => {
  const { selectedCity, setIsChatOpen, setIsHelpOpen, setIsWheelOpen } = useApp();

  return (
    <footer className="relative bg-zinc-950 text-white pt-12 pb-8 border-t border-amber-500/20 overflow-hidden mt-16">
      {/* Wave SVG divider */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden leading-none opacity-20">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-8 text-amber-500 fill-current"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center font-black text-black text-base shadow">
              FT
            </div>
            <span className="text-xl font-black text-amber-400 tracking-wider uppercase">
              FingerTip
            </span>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed mb-4">
            A Smart Way to Book Trusted Home Services across India. Fast, verified, and transparent pricing.
          </p>
          <div className="flex items-center gap-2 text-xs text-amber-300 font-semibold">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>Active City: <strong>{selectedCity}</strong></span>
          </div>
        </div>

        <div>
          <h4 className="font-extrabold text-sm text-amber-400 uppercase tracking-wider mb-3">
            Quick Features
          </h4>
          <ul className="space-y-2 text-xs text-zinc-300">
            <li>
              <button onClick={() => setIsWheelOpen(true)} className="hover:text-amber-400 transition flex items-center gap-1">
                🎡 Daily Reward Wheel
              </button>
            </li>
            <li>
              <button onClick={() => setIsChatOpen(true)} className="hover:text-amber-400 transition flex items-center gap-1">
                🤖 AI Smart Assistant
              </button>
            </li>
            <li>
              <button onClick={() => setIsHelpOpen(true)} className="hover:text-amber-400 transition flex items-center gap-1">
                ❓ Help & Safety Center
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-extrabold text-sm text-amber-400 uppercase tracking-wider mb-3">
            Trust & Safety
          </h4>
          <ul className="space-y-2 text-xs text-zinc-400">
            <li className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" /> 100% Admin Verified Partners
            </li>
            <li className="flex items-center gap-1.5 text-amber-300 font-bold">
              <Award className="w-4 h-4" /> Official Service Certificates
            </li>
            <li>Zero Cancellation Fee Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="font-extrabold text-sm text-amber-400 uppercase tracking-wider mb-3">
            Customer Support
          </h4>
          <p className="text-xs text-zinc-400 mb-2">24x7 Emergency Hotline:</p>
          <a href="tel:180010899" className="text-base font-extrabold text-amber-400 block mb-3 hover:underline">
            📞 1800-108-9999
          </a>
          <button
            onClick={() => setIsChatOpen(true)}
            className="w-full py-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold uppercase tracking-wider hover:bg-amber-500 hover:text-black transition flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            LIVE AI CHAT ASSISTANT
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-zinc-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-2">
        <p>© 2026 FingerTip HomeEase Inc. All rights reserved.</p>
        <div className="flex items-center gap-1 text-zinc-400">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
          <span>for trusted home service booking</span>
        </div>
      </div>
    </footer>
  );
};
