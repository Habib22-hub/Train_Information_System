import React, { useState, useEffect, useMemo } from 'react';
import { 
  Compass, 
  Search, 
  Filter, 
  SlidersHorizontal, 
  Scale, 
  Bookmark, 
  ArrowRight, 
  Layers, 
  Grid, 
  List, 
  RotateCcw,
  Sparkles,
  Zap,
  Globe,
  Flame,
  Gauge
} from 'lucide-react';
import { api } from '../services/apiService';
import { Locomotive, EngineCategory } from '../types/railway';
import { useFavorites } from '../context/FavoritesContext';
import { useComparison } from '../context/ComparisonContext';

interface LocomotivesPageProps {
  navigate: (path: string) => void;
  initialCategory?: string;
}

export const LocomotivesPage: React.FC<LocomotivesPageProps> = ({ navigate, initialCategory }) => {
  const [engines, setEngines] = useState<Locomotive[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');
  const [selectedManufacturer, setSelectedManufacturer] = useState<string>('All');
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [selectedTraction, setSelectedTraction] = useState<string>('All');
  const [minHp, setMinHp] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('horsepowerHP');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const { isFavorite, toggleFavorite } = useFavorites();
  const { isEngineInCompare, toggleCompareEngine } = useComparison();

  useEffect(() => {
    const fetchEngines = async () => {
      setLoading(true);
      try {
        const res = await api.getEngines();
        setEngines(res.data);
      } catch (err) {
        console.error('Failed to load engines', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEngines();
  }, []);

  // Compute unique filter options
  const categories = useMemo(() => {
    const set = new Set(engines.map((e) => e.category));
    return ['All', ...Array.from(set)];
  }, [engines]);

  const manufacturers = useMemo(() => {
    const set = new Set(engines.map((e) => e.manufacturer.split('/')[0].trim()));
    return ['All', ...Array.from(set)];
  }, [engines]);

  const countries = useMemo(() => {
    const set = new Set(engines.map((e) => e.country));
    return ['All', ...Array.from(set)];
  }, [engines]);

  // Filter & sort logic
  const filteredEngines = useMemo(() => {
    return engines
      .filter((engine) => {
        if (selectedCategory !== 'All' && engine.category !== selectedCategory) return false;
        if (selectedManufacturer !== 'All' && !engine.manufacturer.toLowerCase().includes(selectedManufacturer.toLowerCase())) return false;
        if (selectedCountry !== 'All' && engine.country !== selectedCountry) return false;
        if (selectedTraction !== 'All' && engine.tractionType !== selectedTraction) return false;
        if (minHp > 0 && engine.horsepowerHP < minHp) return false;
        if (search.trim()) {
          const q = search.toLowerCase();
          const match =
            engine.name.toLowerCase().includes(q) ||
            engine.classCode.toLowerCase().includes(q) ||
            engine.category.toLowerCase().includes(q) ||
            engine.manufacturer.toLowerCase().includes(q) ||
            engine.country.toLowerCase().includes(q) ||
            engine.tags.some((t) => t.toLowerCase().includes(q));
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
  }, [engines, selectedCategory, selectedManufacturer, selectedCountry, selectedTraction, minHp, search, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredEngines.length / itemsPerPage) || 1;
  const paginatedEngines = filteredEngines.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedManufacturer('All');
    setSelectedCountry('All');
    setSelectedTraction('All');
    setMinHp(0);
    setSortBy('horsepowerHP');
    setSortOrder('desc');
    setCurrentPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse"></span>
              <span>Locomotive & Engine Encyclopedia</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              Railway Locomotives Directory
            </h1>
            <p className="text-sm text-blue-100 max-w-2xl leading-relaxed">
              Inspect technical architectures, tractive effort ratings, wheel notations (Whyte / UIC), and propulsion electronics of electric, diesel, and steam engines worldwide.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => navigate('/compare')}
              className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/20 text-xs font-bold flex items-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <Scale className="w-4 h-4" />
              <span>Compare Engines</span>
            </button>
            <button
              onClick={() => navigate('/learn')}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold flex items-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <span>Decoders & Quiz</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
        {/* Top Filter Row: Search + Category Pills */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-blue-600 dark:text-blue-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by class (WAP-7), manufacturer, country, or tag..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                className={`px-3.5 py-2 rounded-xl font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white font-bold shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Secondary Filter Dropdowns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
          {/* Manufacturer */}
          <div>
            <label className="block text-slate-500 dark:text-slate-400 text-[11px] mb-1 font-semibold">Manufacturer</label>
            <select
              value={selectedManufacturer}
              onChange={(e) => {
                setSelectedManufacturer(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {manufacturers.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* Country */}
          <div>
            <label className="block text-slate-500 dark:text-slate-400 text-[11px] mb-1 font-semibold">Country</label>
            <select
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Horsepower Filter */}
          <div>
            <label className="block text-slate-500 dark:text-slate-400 text-[11px] mb-1 font-semibold">Min Power: {minHp ? `${minHp} HP` : 'Any'}</label>
            <select
              value={minHp}
              onChange={(e) => {
                setMinHp(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={0}>All Horsepower</option>
              <option value={3000}>3,000+ HP</option>
              <option value={5000}>5,000+ HP</option>
              <option value={8000}>8,000+ HP</option>
              <option value={15000}>15,000+ HP (High Speed)</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-slate-500 dark:text-slate-400 text-[11px] mb-1 font-semibold">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="horsepowerHP">Horsepower (Power)</option>
              <option value="maxSpeedKmh">Max Speed</option>
              <option value="tractiveEffortKN">Tractive Effort</option>
              <option value="classCode">Class Code</option>
              <option value="productionYear">Production Year</option>
            </select>
          </div>

          {/* Sort Order */}
          <div>
            <label className="block text-slate-500 dark:text-slate-400 text-[11px] mb-1 font-semibold">Order</label>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-left font-medium cursor-pointer"
            >
              {sortOrder === 'desc' ? 'Highest First ↓' : 'Lowest First ↑'}
            </button>
          </div>

          {/* Reset & View Mode */}
          <div className="flex items-end gap-2">
            <button
              onClick={resetFilters}
              className="flex-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 p-2 rounded-lg text-slate-600 dark:text-slate-300 flex items-center justify-center gap-1.5 cursor-pointer"
              title="Reset all filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 p-2 rounded-lg text-slate-600 dark:text-slate-300 cursor-pointer"
              title="Toggle View Mode"
            >
              {viewMode === 'grid' ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
        <span>
          Showing <strong className="text-slate-800 dark:text-white font-bold">{filteredEngines.length}</strong> locomotives cataloged
        </span>
        <span>
          Page {currentPage} of {totalPages}
        </span>
      </div>

      {/* Locomotive List / Grid */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs">Loading locomotive specifications...</p>
        </div>
      ) : filteredEngines.length === 0 ? (
        <div className="py-16 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 space-y-4 shadow-sm">
          <Compass className="w-12 h-12 mx-auto text-slate-400" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">No locomotives match your filters</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search term, resetting the horsepower threshold, or selecting "All" categories.
          </p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs cursor-pointer shadow-md"
          >
            Clear All Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedEngines.map((engine) => {
            const isFav = isFavorite(engine.id);
            const inCompare = isEngineInCompare(engine.id);
            const isElectric = engine.category.includes('Electric');

            return (
              <div
                key={engine.id}
                className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md overflow-hidden flex flex-col justify-between transition-all duration-200"
              >
                {/* Image */}
                <div>
                  <div className="relative h-48 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <img
                      src={engine.coverImage}
                      alt={engine.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full shadow-sm ${
                        isElectric ? 'bg-red-500 text-white' : 'bg-emerald-600 text-white'
                      }`}>
                        {engine.category.split(' ')[0]} • {engine.horsepowerHP.toLocaleString()} HP
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <button
                        onClick={() => toggleCompareEngine(engine)}
                        className={`p-2 rounded-xl backdrop-blur-md transition-all cursor-pointer ${
                          inCompare
                            ? 'bg-blue-600 text-white font-bold'
                            : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white'
                        }`}
                        title="Compare specs"
                      >
                        <Scale className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          toggleFavorite({
                            id: engine.id,
                            type: 'ENGINE',
                            title: engine.name,
                            code: engine.classCode,
                            category: engine.category,
                            coverImage: engine.coverImage,
                          })
                        }
                        className={`p-2 rounded-xl backdrop-blur-md transition-all cursor-pointer ${
                          isFav
                            ? 'bg-red-500 text-white'
                            : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white'
                        }`}
                        title="Bookmark"
                      >
                        <Bookmark className="w-4 h-4 fill-current" />
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                      <span className="font-mono bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-700">
                        {engine.wheelArrangement}
                      </span>
                      <span className="bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded-md font-medium text-slate-200">{engine.country}</span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-3">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-xl font-extrabold text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors">
                          {engine.classCode}
                        </h3>
                        <span className="text-xs font-semibold text-slate-400">{engine.productionYear}</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">{engine.name}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-2 leading-relaxed">
                        {engine.shortDescription}
                      </p>
                    </div>

                    {/* Spec Row */}
                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-200 dark:border-slate-800 text-center font-mono">
                      <div className="bg-slate-50 dark:bg-slate-950/50 p-2 rounded-xl border border-slate-200 dark:border-slate-800/80">
                        <span className="text-[10px] text-slate-500 uppercase block font-sans">Power</span>
                        <span className="text-xs font-bold text-red-500 dark:text-red-400">{engine.horsepowerHP.toLocaleString()} HP</span>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-950/50 p-2 rounded-xl border border-slate-200 dark:border-slate-800/80">
                        <span className="text-[10px] text-slate-500 uppercase block font-sans">Max Speed</span>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{engine.maxSpeedKmh} km/h</span>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-950/50 p-2 rounded-xl border border-slate-200 dark:border-slate-800/80">
                        <span className="text-[10px] text-slate-500 uppercase block font-sans">Tractive</span>
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{engine.tractiveEffortKN} kN</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Button */}
                <div className="p-5 pt-0 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="truncate max-w-[180px]">{engine.manufacturer.split('/')[0]}</span>
                    <span className="text-slate-400 font-mono">{engine.weightTons} T</span>
                  </div>

                  <button
                    onClick={() => navigate(`/engines/${engine.id}`)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-750 text-blue-600 dark:text-blue-400 font-bold text-xs transition-colors cursor-pointer"
                  >
                    <span>View Technical Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="space-y-3">
          {paginatedEngines.map((engine) => (
            <div
              key={engine.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 transition-all shadow-sm hover:shadow-md"
            >
              <div
                className="flex items-center gap-4 flex-1 min-w-0 cursor-pointer"
                onClick={() => navigate(`/engines/${engine.id}`)}
              >
                <img
                  src={engine.coverImage}
                  alt={engine.name}
                  className="w-20 h-20 rounded-xl object-cover bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0"
                />
                <div className="truncate">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-800 dark:text-white hover:text-blue-600">{engine.classCode}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-bold">
                      {engine.category}
                    </span>
                    <span className="text-xs text-slate-400">{engine.country}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 truncate mt-0.5">{engine.name}</p>
                  <div className="flex items-center gap-4 text-xs font-mono text-slate-500 mt-2">
                    <span>Power: <strong className="text-red-500">{engine.horsepowerHP} HP</strong></span>
                    <span>Speed: <strong className="text-blue-600">{engine.maxSpeedKmh} km/h</strong></span>
                    <span>Arrangement: <strong className="text-slate-700 dark:text-slate-300">{engine.wheelArrangement}</strong></span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleCompareEngine(engine)}
                  className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1 border cursor-pointer ${
                    isEngineInCompare(engine.id)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Compare</span>
                </button>
                <button
                  onClick={() => navigate(`/engines/${engine.id}`)}
                  className="px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                >
                  <span>Specs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shadow-sm"
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-9 h-9 rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-sm ${
                currentPage === page
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shadow-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};
