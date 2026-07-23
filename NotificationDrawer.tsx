import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, CheckCheck, Trash2, X, Sparkles, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationDrawer: React.FC<Props> = ({ isOpen, onClose }) => {
  const { notifications, markNotificationRead, clearNotifications } = useApp();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-neutral-900 border-l border-neutral-800 h-full p-6 text-white flex flex-col justify-between shadow-2xl"
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-neutral-800 mb-6">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-lg">Notifications</h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={clearNotifications}
                className="text-xs text-neutral-400 hover:text-rose-400 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
              <button onClick={onClose} className="text-neutral-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-140px)] pr-1">
            {notifications.length === 0 ? (
              <div className="py-12 text-center text-neutral-500 text-xs">
                No notifications right now.
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markNotificationRead(n.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    !n.read
                      ? 'bg-amber-500/10 border-amber-500/40 shadow-md'
                      : 'bg-neutral-950 border-neutral-800/80 opacity-75'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-bold text-sm text-white">{n.title}</h4>
                    <span className="text-[10px] text-neutral-400 shrink-0">{n.timestamp}</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed">{n.message}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-bold rounded-2xl text-xs"
        >
          Close Drawer
        </button>
      </motion.div>
    </div>
  );
};
