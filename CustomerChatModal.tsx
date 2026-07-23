import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Send, User, Sparkles, X, Headphones, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ChatMessage } from '../../types';

export const CustomerChatModal: React.FC = () => {
  const { isChatOpen, setIsChatOpen } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'bot',
      text: 'Hello! I am FingerTip AI Assistant 🤖. How can I assist you with home service bookings or pricing today?',
      timestamp: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: input,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    const query = input.toLowerCase();
    setInput('');

    setTimeout(() => {
      let botReply = 'I am here to help! You can search for Electricians, Plumbers, AC Repair, and more from the dashboard.';
      if (query.includes('plumber') || query.includes('water') || query.includes('pipe')) {
        botReply = 'We have 12+ verified Plumbers available in your city! Select Plumber category from the top grid or tap Fetch Location on the map.';
      } else if (query.includes('emergency')) {
        botReply = 'Click the glowing red EMERGENCY BOOKING button for 5-minute priority dispatch!';
      } else if (query.includes('pay') || query.includes('subscription') || query.includes('qr')) {
        botReply = 'Subscribe for ₹40/month via PhonePe/GooglePay/Paytm QR Code to Kandimalla Karthik for zero platform fees!';
      } else if (query.includes('price') || query.includes('cost') || query.includes('charge')) {
        botReply = 'Standard hourly rates start at ₹250/hr depending on skill category. You can also apply coupon SAVE50 for ₹50 OFF!';
      } else if (query.includes('admin') || query.includes('report')) {
        botReply = 'You can report any supplier using the Report button on their card. Case details go straight to the Admin panel.';
      }

      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'bot',
        text: botReply,
        timestamp: 'Just now',
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 800);
  };

  if (!isChatOpen) {
    return (
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-black shadow-[0_0_30px_rgba(234,179,8,0.4)] border-2 border-white cursor-pointer flex items-center gap-2 group"
      >
        <Bot className="w-6 h-6 text-black" />
        <span className="text-xs font-black uppercase hidden sm:inline">AI Help Assistant</span>
      </motion.button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm bg-neutral-900 border border-amber-500/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-white">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black flex items-center justify-between font-bold">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-black" />
          <span className="text-sm">FingerTip Assistant</span>
        </div>
        <button onClick={() => setIsChatOpen(false)} className="text-black hover:opacity-75">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="p-4 h-72 overflow-y-auto space-y-3 bg-neutral-950 text-xs">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-2 ${
              m.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {m.sender === 'bot' && (
              <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center shrink-0">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}
            <div
              className={`p-3 rounded-2xl max-w-[80%] ${
                m.sender === 'user'
                  ? 'bg-amber-500 text-black font-semibold'
                  : 'bg-neutral-900 text-neutral-200 border border-neutral-800'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-3 bg-neutral-900 border-t border-neutral-800 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI anything about home services..."
          className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-amber-400"
        />
        <button
          type="submit"
          className="p-2.5 bg-amber-500 text-black rounded-xl hover:bg-amber-400 font-bold"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
