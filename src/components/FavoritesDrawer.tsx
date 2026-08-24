import React from 'react';
import { X, Bookmark, Trash2, ArrowRight, Compass, Layers, Box, Train } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  navigate: (path: string) => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({ isOpen, onClose, navigate }) => {
  const { favorites, removeFavorite, clearFavorites } = useFavorites();

  if (!isOpen) return null;

  const handleOpenItem = (type: string, id: string) => {
    onClose();
    if (type === 'ENGINE') navigate(`/engines/${id}`);
    else if (type === 'COACH') navigate(`/coaches/${id}`);
    else if (type === 'WAGON') navigate(`/wagons/${id}`);
    else if (type === 'TRAIN') navigate(`/trains/${id}`);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'ENGINE': return <Compass className="w-3.5 h-3.5 text-amber-400" />;
      case 'COACH': return <Layers className="w-3.5 h-3.5 text-blue-400" />;
      case 'WAGON': return <Box className="w-3.5 h-3.5 text-emerald-400" />;
      default: return <Train className="w-3.5 h-3.5 text-purple-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-10 flex flex-col h-full animate-slideLeft">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/60">
          <div className="flex items-center gap-2 text-slate-800 dark:text-white">
            <Bookmark className="w-5 h-5 text-red-500" />
            <h2 className="font-bold text-base">Saved Fleet & Bookmarks</h2>
            <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-800">
              {favorites.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {favorites.length === 0 ? (
            <div className="py-16 text-center text-slate-400 space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500">
                <Bookmark className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No Saved Items</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                Bookmark your favorite locomotives, coaches, and wagons to access their specs quickly from any page.
              </p>
            </div>
          ) : (
            favorites.map((item) => (
              <div
                key={item.id}
                className="group flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 hover:bg-blue-50/50 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-800 transition-all shadow-sm"
              >
                <div
                  className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer"
                  onClick={() => handleOpenItem(item.type, item.id)}
                >
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="w-12 h-12 rounded-xl object-cover bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0"
                  />
                  <div className="truncate">
                    <div className="flex items-center gap-1.5">
                      {getIcon(item.type)}
                      <span className="font-bold text-sm text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors truncate">
                        {item.code}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{item.title}</p>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">{item.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 pl-2">
                  <button
                    onClick={() => handleOpenItem(item.type, item.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    title="View Details"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => removeFavorite(item.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                    title="Remove from bookmarks"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {favorites.length > 0 && (
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 flex items-center justify-between">
            <button
              onClick={clearFavorites}
              className="text-xs text-rose-600 dark:text-rose-400 hover:underline font-medium transition-colors cursor-pointer"
            >
              Clear All Bookmarks
            </button>
            <span className="text-xs text-slate-400">Stored locally in your browser</span>
          </div>
        )}
      </div>
    </div>
  );
};
