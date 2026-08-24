import React, { useState, useEffect, useMemo } from 'react';
import { 
  Box, 
  Search, 
  Bookmark, 
  ArrowRight, 
  RotateCcw,
  Weight,
  Layers,
  Fuel,
  PackageCheck
} from 'lucide-react';
import { api } from '../services/apiService';
import { GoodsWagon, WagonCategory } from '../types/railway';
import { useFavorites } from '../context/FavoritesContext';

interface WagonsPageProps {
  navigate: (path: string) => void;
  initialCategory?: string;
}

export const WagonsPage: React.FC<WagonsPageProps> = ({ navigate, initialCategory }) => {
  const [wagons, setWagons] = useState<GoodsWagon[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');
  const [sortBy, setSortBy] = useState<string>('carryingCapacityTons');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const fetchWagons = async () => {
      setLoading(true);
      try {
        const res = await api.getWagons();
        setWagons(res.data);
      } catch (err) {
        console.error('Failed to load wagons', err);
      } finally {
        setLoading(false);
      }
    };
    fetchWagons();
  }, []);

  const categories = useMemo(() => {
    const set = new Set(wagons.map((w) => w.category));
    return ['All', ...Array.from(set)];
  }, [wagons]);

  const filteredWagons = useMemo(() => {
    return wagons
      .filter((w) => {
        if (selectedCategory !== 'All' && w.category !== selectedCategory) return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          const match =
            w.name.toLowerCase().includes(q) ||
            w.wagonCode.toLowerCase().includes(q) ||
            w.category.toLowerCase().includes(q) ||
            w.mainUsage.toLowerCase().includes(q) ||
            w.suitableCargo.some((c) => c.toLowerCase().includes(q));
          if (!match) return false;
        }
        return true;
      })
      .sort((a: any, b: any) => {
        const order = sortOrder === 'asc' ? 1 : -1;
        if (typeof a[sortBy] === 'number') {
          return (a[sortBy] - b[sortBy]) * order;
        }
        return String(a[sortBy]).localeCompare(String(b[sortBy])) * order;
      });
  }, [wagons, selectedCategory, search, sortBy, sortOrder]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-slate-800 p-8 shadow-2xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
            <Box className="w-4 h-4" />
            <span>Goods & Freight Rolling Stock</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Freight & Industrial Goods Wagons
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Explore high-axle mineral box wagons (BOXNHL), volatile fuel tankers (BTPN), intermodal double-stack container flats (BLCA), and automated rapid bottom-discharge coal hoppers (BOBRN).
          </p>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search wagon (BOXNHL, BTPN, Coal, Petroleum, Container)..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-xl font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
          <span className="text-slate-400">
            Showing <strong className="text-white">{filteredWagons.length}</strong> freight wagons
          </span>
          <div className="flex items-center gap-2">
            <span className="text-slate-500">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg p-1.5 text-slate-200"
            >
              <option value="carryingCapacityTons">Payload (Carrying Capacity)</option>
              <option value="tareWeightTons">Tare Weight</option>
              <option value="maxSpeedKmh">Speed Limit</option>
              <option value="wagonCode">Wagon Code</option>
            </select>
          </div>
        </div>
      </div>

      {/* Wagon Cards Grid */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
          <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs">Loading wagon specifications...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWagons.map((wagon) => {
            const isFav = isFavorite(wagon.id);

            return (
              <div
                key={wagon.id}
                className="group bg-slate-900 rounded-2xl border border-slate-800 hover:border-emerald-500/50 shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 bg-slate-950 overflow-hidden">
                  <img
                    src={wagon.coverImage}
                    alt={wagon.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/30" />

                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-emerald-950/90 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
                      {wagon.category}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <button
                      onClick={() =>
                        toggleFavorite({
                          id: wagon.id,
                          type: 'WAGON',
                          title: wagon.name,
                          code: wagon.wagonCode,
                          category: wagon.category,
                          coverImage: wagon.coverImage,
                        })
                      }
                      className={`p-2 rounded-lg backdrop-blur-md transition-all ${
                        isFav ? 'bg-red-600 text-white' : 'bg-slate-950/70 text-slate-300 hover:text-amber-400'
                      }`}
                      title="Bookmark"
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-300">
                    <span className="font-mono bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800">
                      Bogie: {wagon.bogieType.split(' ')[0]}
                    </span>
                    <span>Max: {wagon.maxSpeedKmh} km/h</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {wagon.wagonCode}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{wagon.name}</p>
                    <p className="text-xs text-slate-300 line-clamp-2 mt-2 leading-relaxed">
                      {wagon.description}
                    </p>
                  </div>

                  {/* Spec Row */}
                  <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800 text-center font-mono">
                    <div className="bg-slate-950/50 p-2 rounded-lg border border-slate-800/80">
                      <span className="text-[10px] text-slate-500 uppercase block font-sans">Payload</span>
                      <span className="text-xs font-bold text-emerald-400">{wagon.carryingCapacityTons} T</span>
                    </div>
                    <div className="bg-slate-950/50 p-2 rounded-lg border border-slate-800/80">
                      <span className="text-[10px] text-slate-500 uppercase block font-sans">Tare Wt.</span>
                      <span className="text-xs font-bold text-amber-400">{wagon.tareWeightTons} T</span>
                    </div>
                    <div className="bg-slate-950/50 p-2 rounded-lg border border-slate-800/80">
                      <span className="text-[10px] text-slate-500 uppercase block font-sans">Gross</span>
                      <span className="text-xs font-bold text-blue-400">{wagon.grossWeightTons} T</span>
                    </div>
                  </div>

                  {/* Cargo tags */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1">
                      {wagon.suitableCargo.slice(0, 3).map((cargo, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                          {cargo}
                        </span>
                      ))}
                      {wagon.suitableCargo.length > 3 && (
                        <span className="text-[10px] text-slate-500">+{wagon.suitableCargo.length - 3} more</span>
                      )}
                    </div>

                    <button
                      onClick={() => navigate(`/wagons/${wagon.id}`)}
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-200 font-semibold text-xs transition-all"
                    >
                      <span>Inspect Freight Payload & Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
