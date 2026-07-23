import React from 'react';
import { motion } from 'motion/react';
import { Heart, Trash2, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SupplierCard } from './SupplierCard';
import { SupplierProfile } from '../../types';

interface Props {
  onBookNow: (supplier: SupplierProfile) => void;
}

export const FavoritesView: React.FC<Props> = ({ onBookNow }) => {
  const { suppliers, favorites, toggleFavorite } = useApp();

  const favoriteSuppliers = suppliers.filter((s) => favorites.includes(s.id));

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 text-white p-2">
      <div className="flex items-center justify-between bg-neutral-900/90 border border-neutral-800 p-6 rounded-3xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-500 border border-rose-500/30">
            <Heart className="w-6 h-6 fill-rose-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Your Saved Favorites</h2>
            <p className="text-xs text-neutral-400">Quickly re-book your preferred technicians.</p>
          </div>
        </div>
        <span className="text-xs text-amber-400 font-bold bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/30">
          {favoriteSuppliers.length} Saved Partners
        </span>
      </div>

      {favoriteSuppliers.length === 0 ? (
        <div className="py-16 text-center rounded-3xl bg-neutral-900/50 border border-neutral-800 text-neutral-400 space-y-2">
          <Heart className="w-12 h-12 text-neutral-600 mx-auto" />
          <p className="text-sm font-semibold">No favorite suppliers added yet.</p>
          <p className="text-xs text-neutral-500">
            Click the ❤️ heart icon on any supplier card to save them here!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteSuppliers.map((sup) => (
            <SupplierCard key={sup.id} supplier={sup} onBookNow={onBookNow} />
          ))}
        </div>
      )}
    </div>
  );
};
