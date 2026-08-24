import React, { useState, useEffect } from 'react';
import { 
  Train, 
  Search, 
  ArrowRight, 
  Zap, 
  Gauge, 
  ShieldAlert, 
  Award, 
  Clock, 
  Layers,
  Sparkles
} from 'lucide-react';
import { api } from '../services/apiService';
import { TrainType } from '../types/railway';

interface TrainTypesPageProps {
  navigate: (path: string) => void;
}

export const TrainTypesPage: React.FC<TrainTypesPageProps> = ({ navigate }) => {
  const [trains, setTrains] = useState<TrainType[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    const fetchTrains = async () => {
      setLoading(true);
      try {
        const res = await api.getTrainTypes();
        setTrains(res.data);
      } catch (err) {
        console.error('Failed to load train types', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrains();
  }, []);

  const categories = ['All', 'Semi-High-Speed EMU Trainset', 'Superfast Premium Express', 'Superfast Intercity Express', 'Heavy Haul Freight Unit'];

  const filteredTrains = trains.filter((t) => {
    if (selectedCategory !== 'All' && t.category !== selectedCategory) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const match =
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.famousRoutes.some((r) => r.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white p-8 sm:p-10 shadow-lg">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold border border-white/30">
            <Train className="w-4 h-4" />
            <span>Know Your Train Section</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            Train Types & Operational Hierarchy
          </h1>
          <p className="text-sm text-blue-100 max-w-2xl leading-relaxed">
            Understand how different passenger express trainsets and heavy-haul freight services are classified, dispatched, and powered across railway networks.
          </p>
        </div>
      </div>

      {/* Search & Tabs */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search train types (Vande Bharat, Rajdhani, Super Vasuki)..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-xl font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {cat.split(' ')[0]} {cat.split(' ')[1] || ''}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Train Cards */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs">Loading train hierarchy...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTrains.map((train) => (
            <div
              key={train.id}
              className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 shadow-sm hover:shadow-md overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-56 bg-slate-100 dark:bg-slate-950 overflow-hidden">
                <img
                  src={train.coverImage}
                  alt={train.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold shadow-md">
                    {train.category}
                  </span>
                </div>

                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full bg-red-500 text-white text-xs font-bold shadow-md">
                    {train.priorityLevel} Priority
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl border border-slate-700 font-mono">
                    Speed: {train.speedRangeKmh}
                  </span>
                  <span className="bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl border border-slate-700">
                    Intro: {train.introducedYear}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors">
                    {train.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {train.shortDescription}
                  </p>
                </div>

                {/* Composition & Motive power */}
                <div className="bg-slate-50 dark:bg-slate-950/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">Rake Composition:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 text-right">{train.typicalComposition}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">Propulsion / Hauler:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 text-right">{train.motivePower}</span>
                  </div>
                </div>

                {/* Action button */}
                <button
                  onClick={() => navigate(`/trains/${train.id}`)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-700 dark:text-slate-200 font-bold text-xs transition-all cursor-pointer"
                >
                  <span>Read Full Train Dossier & Routes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
