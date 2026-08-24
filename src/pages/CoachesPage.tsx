import React, { useState, useEffect, useMemo } from 'react';
import { 
  Layers, 
  Search, 
  Scale, 
  Bookmark, 
  ArrowRight, 
  RotateCcw,
  Users,
  Gauge,
  Wind,
  ShieldAlert,
  Grid,
  List
} from 'lucide-react';
import { api } from '../services/apiService';
import { PassengerCoach, CoachCategory, CoachFamily } from '../types/railway';
import { useFavorites } from '../context/FavoritesContext';
import { useComparison } from '../context/ComparisonContext';

interface CoachesPageProps {
  navigate: (path: string) => void;
  initialFamily?: string;
}

export const CoachesPage: React.FC<CoachesPageProps> = ({ navigate, initialFamily }) => {
  const [coaches, setCoaches] = useState<PassengerCoach[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedFamily, setSelectedFamily] = useState<string>(initialFamily || 'All');
  const [acFilter, setAcFilter] = useState<'All' | 'AC' | 'Non-AC'>('All');
  const [sortBy, setSortBy] = useState<string>('seatingCapacity');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const { isFavorite, toggleFavorite } = useFavorites();
  const { isCoachInCompare, toggleCompareCoach } = useComparison();

  useEffect(() => {
    const fetchCoaches = async () => {
      setLoading(true);
      try {
        const res = await api.getCoaches();
        setCoaches(res.data);
      } catch (err) {
        console.error('Failed to load coaches', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCoaches();
  }, []);

  const categories = useMemo(() => {
    const set = new Set(coaches.map((c) => c.category));
    return ['All', ...Array.from(set)];
  }, [coaches]);

  const families = useMemo(() => {
    const set = new Set(coaches.map((c) => c.coachFamily));
    return ['All', ...Array.from(set)];
  }, [coaches]);

  const filteredCoaches = useMemo(() => {
    return coaches
      .filter((coach) => {
        if (selectedCategory !== 'All' && coach.category !== selectedCategory) return false;
        if (selectedFamily !== 'All' && coach.coachFamily !== selectedFamily) return false;
        if (acFilter === 'AC' && !coach.airConditioned) return false;
        if (acFilter === 'Non-AC' && coach.airConditioned) return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          const match =
            coach.name.toLowerCase().includes(q) ||
            coach.coachCode.toLowerCase().includes(q) ||
            coach.category.toLowerCase().includes(q) ||
            coach.coachFamily.toLowerCase().includes(q) ||
            coach.manufacturer.toLowerCase().includes(q) ||
            coach.tags.some((t) => t.toLowerCase().includes(q));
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
  }, [coaches, selectedCategory, selectedFamily, acFilter, search, sortBy, sortOrder]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedFamily('All');
    setAcFilter('All');
    setSortBy('seatingCapacity');
    setSortOrder('desc');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse"></span>
              <span>Passenger Coach Encyclopedia</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Passenger Rolling Stock & Coach Classes
            </h1>
            <p className="text-sm text-blue-100 max-w-2xl leading-relaxed">
              Study the interior layout, safety architecture (anti-telescopic stainless steel shells, CBC couplers), FIAT bogies, and air-conditioning systems across global and Indian coach families.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => navigate('/compare')}
              className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/20 text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <Scale className="w-4 h-4" />
              <span>Compare Coaches</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-blue-600 dark:text-blue-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search coach (LWACCN, WGSCN, 3AC, Vande Bharat)..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Family Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {families.map((fam) => (
              <button
                key={fam}
                onClick={() => setSelectedFamily(fam)}
                className={`px-3.5 py-2 rounded-xl font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedFamily === fam
                    ? 'bg-blue-600 text-white font-bold shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {fam}
              </button>
            ))}
          </div>
        </div>

        {/* Dropdowns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
          <div>
            <label className="block text-slate-500 dark:text-slate-400 text-[11px] mb-1 font-semibold">Coach Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-500 dark:text-slate-400 text-[11px] mb-1 font-semibold">Climate Control</label>
            <select
              value={acFilter}
              onChange={(e: any) => setAcFilter(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Coaches</option>
              <option value="AC">Air Conditioned (AC)</option>
              <option value="Non-AC">Non-AC (Ventilated)</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-500 dark:text-slate-400 text-[11px] mb-1 font-semibold">Sort Field</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="seatingCapacity">Seating Capacity</option>
              <option value="maxSpeedKmh">Max Speed</option>
              <option value="tareWeightTons">Tare Weight</option>
              <option value="coachCode">Coach Code</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-500 dark:text-slate-400 text-[11px] mb-1 font-semibold">Sort Order</label>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-left font-medium cursor-pointer"
            >
              {sortOrder === 'desc' ? 'Highest First ↓' : 'Lowest First ↑'}
            </button>
          </div>

          <div className="sm:col-span-2 flex items-end gap-2">
            <button
              onClick={resetFilters}
              className="flex-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 p-2 rounded-lg text-slate-600 dark:text-slate-300 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
            <button
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 p-2 rounded-lg text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              {viewMode === 'grid' ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Results info */}
      <div className="text-xs text-slate-500 dark:text-slate-400">
        Displaying <strong className="text-slate-800 dark:text-white font-bold">{filteredCoaches.length}</strong> passenger coach types
      </div>

      {/* Grid or List */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs">Loading coach encyclopedia...</p>
        </div>
      ) : filteredCoaches.length === 0 ? (
        <div className="py-16 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 space-y-4 shadow-sm">
          <Layers className="w-12 h-12 mx-auto text-slate-400" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">No coaches match current criteria</h3>
          <button
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs cursor-pointer shadow-md"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCoaches.map((coach) => {
            const isFav = isFavorite(coach.id);
            const inCompare = isCoachInCompare(coach.id);

            return (
              <div
                key={coach.id}
                className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md overflow-hidden flex flex-col justify-between transition-all duration-200"
              >
                <div>
                  <div className="relative h-48 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <img
                      src={coach.coverImage}
                      alt={coach.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-blue-600 text-white shadow-sm">
                        {coach.category}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <button
                        onClick={() => toggleCompareCoach(coach)}
                        className={`p-2 rounded-xl backdrop-blur-md transition-all cursor-pointer ${
                          inCompare ? 'bg-blue-600 text-white' : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white'
                        }`}
                        title="Compare"
                      >
                        <Scale className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite({
                            id: coach.id,
                            type: 'COACH',
                            title: coach.name,
                            code: coach.coachCode,
                            category: coach.category,
                            coverImage: coach.coverImage,
                          })
                        }
                        className={`p-2 rounded-xl backdrop-blur-md transition-all cursor-pointer ${
                          isFav ? 'bg-red-500 text-white' : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white'
                        }`}
                        title="Bookmark"
                      >
                        <Bookmark className="w-4 h-4 fill-current" />
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                      <span className="font-mono bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-700">
                        {coach.coachFamily.split('(')[0]}
                      </span>
                      <span className="bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded-md font-medium text-slate-200">{coach.airConditioned ? 'Air-Conditioned' : 'Non-AC'}</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors">
                        {coach.coachCode}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">{coach.name}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-2 leading-relaxed">
                        {coach.description}
                      </p>
                    </div>

                    {/* Spec Row */}
                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-200 dark:border-slate-800 text-center font-mono">
                      <div className="bg-slate-50 dark:bg-slate-950/50 p-2 rounded-xl border border-slate-200 dark:border-slate-800/80">
                        <span className="text-[10px] text-slate-500 uppercase block font-sans">Capacity</span>
                        <span className="text-xs font-bold text-red-500 dark:text-red-400">{coach.seatingCapacity} Berths</span>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-950/50 p-2 rounded-xl border border-slate-200 dark:border-slate-800/80">
                        <span className="text-[10px] text-slate-500 uppercase block font-sans">Max Speed</span>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{coach.maxSpeedKmh} km/h</span>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-950/50 p-2 rounded-xl border border-slate-200 dark:border-slate-800/80">
                        <span className="text-[10px] text-slate-500 uppercase block font-sans">Tare Wt.</span>
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{coach.tareWeightTons} T</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="truncate max-w-[180px]">{coach.bogieType.split(' ')[0]} Bogie</span>
                    <span className="font-mono text-slate-400">{coach.lengthMeters}m L</span>
                  </div>

                  <button
                    onClick={() => navigate(`/coaches/${coach.id}`)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-750 text-blue-600 dark:text-blue-400 font-bold text-xs transition-colors cursor-pointer"
                  >
                    <span>View Seating & Engineering Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
