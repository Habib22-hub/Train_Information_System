import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Compass, Layers, Box, Train, ArrowRight, CornerDownLeft, Sparkles } from 'lucide-react';
import { api } from '../services/apiService';
import { Locomotive, PassengerCoach, GoodsWagon, TrainType } from '../types/railway';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  navigate: (path: string) => void;
}

type TabCategory = 'ALL' | 'ENGINES' | 'COACHES' | 'WAGONS' | 'TRAINS';

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose, navigate }) => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<TabCategory>('ALL');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{
    engines: Locomotive[];
    coaches: PassengerCoach[];
    wagons: GoodsWagon[];
    trainTypes: TrainType[];
  }>({
    engines: [],
    coaches: [],
    wagons: [],
    trainTypes: [],
  });

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setResults({ engines: [], coaches: [], wagons: [], trainTypes: [] });
    }
  }, [isOpen]);

  // Handle live search with debounce
  useEffect(() => {
    if (!query.trim()) {
      setResults({ engines: [], coaches: [], wagons: [], trainTypes: [] });
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const data = await api.search(query);
        setResults(data);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  // Handle global escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalResults =
    results.engines.length + results.coaches.length + results.wagons.length + results.trainTypes.length;

  const handleSelect = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50 dark:bg-slate-950/50">
          <Search className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search locomotives (WAP-7, GEVO), coaches (LHB 3AC), freight wagons (BOXNHL), or trains..."
            className="flex-1 bg-transparent text-slate-800 dark:text-slate-100 placeholder-slate-400 text-base focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-1 text-xs font-medium rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Filter Category Tabs */}
        <div className="px-4 py-2 bg-slate-50/70 dark:bg-slate-950/30 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('ALL')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
              activeTab === 'ALL'
                ? 'bg-blue-600 text-white font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-150 dark:hover:bg-slate-800'
            }`}
          >
            All Results ({totalResults})
          </button>
          <button
            onClick={() => setActiveTab('ENGINES')}
            className={`px-3 py-1 rounded-lg font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'ENGINES'
                ? 'bg-blue-600 text-white font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-150 dark:hover:bg-slate-800'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Locomotives ({results.engines.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('COACHES')}
            className={`px-3 py-1 rounded-lg font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'COACHES'
                ? 'bg-blue-600 text-white font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-150 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Coaches ({results.coaches.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('WAGONS')}
            className={`px-3 py-1 rounded-lg font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'WAGONS'
                ? 'bg-blue-600 text-white font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-150 dark:hover:bg-slate-800'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            <span>Wagons ({results.wagons.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('TRAINS')}
            className={`px-3 py-1 rounded-lg font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'TRAINS'
                ? 'bg-blue-600 text-white font-bold shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-150 dark:hover:bg-slate-800'
            }`}
          >
            <Train className="w-3.5 h-3.5" />
            <span>Train Types ({results.trainTypes.length})</span>
          </button>
        </div>

        {/* Results Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {loading && (
            <div className="py-12 flex flex-col items-center justify-center text-slate-400 gap-2">
              <div className="w-6 h-6 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
              <span className="text-xs">Searching encyclopedia records...</span>
            </div>
          )}

          {!loading && !query && (
            <div className="py-8 text-center text-slate-400 space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-slate-800 flex items-center justify-center text-amber-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-300">Quick Global Search</p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  Type any locomotive model, coach code, wagon type, traction category, or train class name to view instant specs.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {['WAP-7', 'LHB 3AC', 'BOXNHL', 'Vande Bharat', 'Big Boy', 'Siemens Vectron', 'BTPN', 'Rajdhani'].map((suggest) => (
                  <button
                    key={suggest}
                    onClick={() => setQuery(suggest)}
                    className="px-2.5 py-1 rounded-lg text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
                  >
                    {suggest}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!loading && query && totalResults === 0 && (
            <div className="py-12 text-center text-slate-400">
              <p className="text-base font-semibold text-slate-300">No railway matches found for "{query}"</p>
              <p className="text-xs text-slate-500 mt-1">Try searching by code (e.g. WAG-9, LWACCN), fuel type, or operator.</p>
            </div>
          )}

          {/* Engine matches */}
          {(activeTab === 'ALL' || activeTab === 'ENGINES') && results.engines.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
                <span className="flex items-center gap-1.5 text-amber-400">
                  <Compass className="w-3.5 h-3.5" /> Locomotives ({results.engines.length})
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {results.engines.map((engine) => (
                  <div
                    key={engine.id}
                    onClick={() => handleSelect(`/engines/${engine.id}`)}
                    className="group flex items-center justify-between p-3 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={engine.coverImage}
                        alt={engine.name}
                        className="w-12 h-12 rounded-lg object-cover bg-slate-800 border border-slate-700 shrink-0"
                      />
                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white group-hover:text-amber-300 transition-colors">
                            {engine.classCode}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-950 text-red-300 border border-red-800/40">
                            {engine.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 truncate">{engine.name}</p>
                        <p className="text-[11px] text-slate-500 font-mono">
                          {engine.horsepowerHP} HP • {engine.maxSpeedKmh} km/h • {engine.wheelArrangement}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 pl-2">
                      <span className="text-xs text-slate-400 hidden sm:inline">{engine.country}</span>
                      <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Coach matches */}
          {(activeTab === 'ALL' || activeTab === 'COACHES') && results.coaches.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 px-1 pt-2">
                <span className="flex items-center gap-1.5 text-blue-400">
                  <Layers className="w-3.5 h-3.5" /> Passenger Coaches ({results.coaches.length})
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {results.coaches.map((coach) => (
                  <div
                    key={coach.id}
                    onClick={() => handleSelect(`/coaches/${coach.id}`)}
                    className="group flex items-center justify-between p-3 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-blue-500/40 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={coach.coverImage}
                        alt={coach.name}
                        className="w-12 h-12 rounded-lg object-cover bg-slate-800 border border-slate-700 shrink-0"
                      />
                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white group-hover:text-blue-300 transition-colors">
                            {coach.coachCode}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-950 text-blue-300 border border-blue-800/40">
                            {coach.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 truncate">{coach.name}</p>
                        <p className="text-[11px] text-slate-500 font-mono">
                          Capacity: {coach.seatingCapacity} berths • {coach.maxSpeedKmh} km/h • {coach.coachFamily}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Wagon matches */}
          {(activeTab === 'ALL' || activeTab === 'WAGONS') && results.wagons.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 px-1 pt-2">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <Box className="w-3.5 h-3.5" /> Freight Wagons ({results.wagons.length})
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {results.wagons.map((wagon) => (
                  <div
                    key={wagon.id}
                    onClick={() => handleSelect(`/wagons/${wagon.id}`)}
                    className="group flex items-center justify-between p-3 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/40 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={wagon.coverImage}
                        alt={wagon.name}
                        className="w-12 h-12 rounded-lg object-cover bg-slate-800 border border-slate-700 shrink-0"
                      />
                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white group-hover:text-emerald-300 transition-colors">
                            {wagon.wagonCode}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800/40">
                            {wagon.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 truncate">{wagon.name}</p>
                        <p className="text-[11px] text-slate-500 font-mono">
                          Payload: {wagon.carryingCapacityTons} T • Tare: {wagon.tareWeightTons} T
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Train Types matches */}
          {(activeTab === 'ALL' || activeTab === 'TRAINS') && results.trainTypes.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 px-1 pt-2">
                <span className="flex items-center gap-1.5 text-purple-400">
                  <Train className="w-3.5 h-3.5" /> Train Types ({results.trainTypes.length})
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {results.trainTypes.map((train) => (
                  <div
                    key={train.id}
                    onClick={() => handleSelect(`/trains/${train.id}`)}
                    className="group flex items-center justify-between p-3 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800 hover:border-purple-500/40 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={train.coverImage}
                        alt={train.name}
                        className="w-12 h-12 rounded-lg object-cover bg-slate-800 border border-slate-700 shrink-0"
                      />
                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white group-hover:text-purple-300 transition-colors">
                            {train.name}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800/40">
                            {train.priorityLevel} Priority
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 truncate">{train.shortDescription}</p>
                        <p className="text-[11px] text-slate-500 font-mono">
                          Speed: {train.speedRangeKmh}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>Navigation:</span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">Click</kbd> to open
            <span>•</span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">ESC</kbd> to exit
          </div>
          <span className="text-amber-400/80 font-medium">RailPedia Instant Search</span>
        </div>
      </div>
    </div>
  );
};
