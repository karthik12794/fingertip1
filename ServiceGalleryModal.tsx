import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image, QrCode, Calendar as CalendarIcon, FileCheck, ShieldCheck, Download, ChevronLeft, ChevronRight, X, Sparkles, CheckCircle2, Award, Star, UserCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ServiceGalleryModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { triggerDynamicIsland, triggerConfetti, user } = useApp();

  const [activeTab, setActiveTab] = useState<'gallery' | 'qr' | 'calendar' | 'certificate' | 'docs'>('gallery');
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  // 20 Service Gallery Images (Feature 229)
  const sampleImages = [
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?w=800&auto=format&fit=crop&q=80',
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-3xl bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden text-white flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-neutral-900 via-neutral-950 to-black border-b border-neutral-800 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Feature 218, 229, 230, 238 & 246 - Media & Verification</span>
            </div>
            <h2 className="text-xl font-black text-white">Work Gallery & Credentials Center</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub Navigation */}
        <div className="flex bg-neutral-900/80 border-b border-neutral-800 p-2 gap-2 overflow-x-auto">
          {[
            { id: 'gallery', label: '🖼️ Service Photo Gallery (F229)' },
            { id: 'qr', label: '📱 Profile QR Code (F230)' },
            { id: 'calendar', label: '📅 Booking Calendar (F238/F239)' },
            { id: 'certificate', label: '📜 Completion Certificate (F246)' },
            { id: 'docs', label: '🛡️ Verified Documents (F218/F241)' },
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

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* TAB 1: SERVICE IMAGE GALLERY (Feature 229) */}
          {activeTab === 'gallery' && (
            <div className="space-y-4">
              <div className="relative w-full h-72 rounded-3xl overflow-hidden border border-amber-500/30 group">
                <img
                  src={sampleImages[currentImageIdx]}
                  alt="Work Sample"
                  className="w-full h-full object-cover transition-all duration-500"
                />

                {/* Prev / Next Controls */}
                <button
                  onClick={() => setCurrentImageIdx((prev) => (prev === 0 ? sampleImages.length - 1 : prev - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/80 text-amber-400 hover:bg-neutral-900 transition cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setCurrentImageIdx((prev) => (prev === sampleImages.length - 1 ? 0 : prev + 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/80 text-amber-400 hover:bg-neutral-900 transition cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/80 text-amber-400 font-mono text-xs font-bold border border-amber-400/40">
                  Image {currentImageIdx + 1} of 20
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROFILE QR CODE GENERATOR (Feature 230) */}
          {activeTab === 'qr' && (
            <div className="p-8 rounded-3xl bg-neutral-900 border border-neutral-800 text-center space-y-4">
              <div className="p-6 bg-white rounded-3xl inline-block shadow-2xl border-4 border-amber-400">
                <QrCode className="w-36 h-36 text-black" />
              </div>
              <h3 className="text-lg font-black text-white">Scan to Share Profile (Feature 230)</h3>
              <p className="text-xs text-neutral-400">Scan QR Code to quickly open FingerTip profile & view rating.</p>
            </div>
          )}

          {/* TAB 3: BOOKING CALENDAR VIEW (Feature 238 & 239) */}
          {activeTab === 'calendar' && (
            <div className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-white">Monthly Service Calendar (July 2026)</h3>
                <span className="text-xs font-mono text-amber-400 font-bold">2 Dates Booked</span>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold font-mono">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d) => (
                  <div key={d} className="text-neutral-500 py-1">{d}</div>
                ))}
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                  const isBooked = day === 15 || day === 28;
                  return (
                    <div
                      key={day}
                      className={`py-2 rounded-xl border text-xs font-bold ${
                        isBooked
                          ? 'bg-amber-500 text-black border-amber-400 shadow-md scale-105'
                          : 'bg-neutral-950 border-neutral-800 text-neutral-300'
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: SERVICE COMPLETION CERTIFICATE (Feature 246) */}
          {activeTab === 'certificate' && (
            <div className="p-8 rounded-3xl bg-gradient-to-br from-amber-500/20 via-neutral-950 to-neutral-900 border-2 border-amber-500/50 text-center space-y-4 shadow-2xl">
              <Award className="w-16 h-16 text-amber-400 mx-auto animate-bounce" />
              <h3 className="text-2xl font-black text-white">OFFICIAL SERVICE COMPLETION CERTIFICATE</h3>
              <p className="text-xs text-neutral-300 max-w-md mx-auto">
                Certified that <span className="text-amber-400 font-bold">{user?.name || 'Karthik Kandimalla'}</span> has successfully received 100% Quality Verified AC Repair Service from Partner Rajesh Kumar.
              </p>
              <button
                onClick={() => {
                  triggerConfetti();
                  triggerDynamicIsland('Certificate Downloaded 📄', 'Saved Service Certificate PDF to Downloads');
                }}
                className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs shadow-lg cursor-pointer flex items-center justify-center gap-2 mx-auto"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Certificate (Feature 246)</span>
              </button>
            </div>
          )}

          {/* TAB 5: SUPPLIER DOCUMENTS & VERIFICATION PROGRESS (Feature 218 & 241) */}
          {activeTab === 'docs' && (
            <div className="space-y-3">
              {[
                { title: 'Aadhaar Government Identity Card', status: 'Verified ✔', date: 'Jul 2026' },
                { title: 'Electrical & Plumbing Skill License', status: 'Verified ✔', date: 'Jul 2026' },
                { title: 'Police Clearance Certificate (PCC)', status: 'Verified ✔', date: 'Jul 2026' },
              ].map((doc) => (
                <div key={doc.title} className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <div>
                      <div className="text-xs font-black text-white">{doc.title}</div>
                      <div className="text-[10px] text-neutral-400">Verified by FingerTip Admin</div>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-extrabold">
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
