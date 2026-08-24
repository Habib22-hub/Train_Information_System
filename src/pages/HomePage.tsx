import React, { useState, useEffect } from 'react';
import { 
  Train, 
  Compass, 
  Layers, 
  Box, 
  Zap, 
  ArrowRight, 
  Search, 
  ShieldCheck, 
  Activity, 
  Sparkles, 
  CheckCircle2, 
  Scale, 
  Bookmark, 
  Gauge, 
  Flame, 
  SlidersHorizontal,
  GraduationCap
} from 'lucide-react';
import { api } from '../services/apiService';
import { Locomotive, PassengerCoach, TrainType, AppStats } from '../types/railway';
import { useFavorites } from '../context/FavoritesContext';
import { useComparison } from '../context/ComparisonContext';

interface HomePageProps {
  navigate: (path: string) => void;
  openSearch: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate, openSearch }) => {
  const [stats, setStats] = useState<AppStats | null>(null);
  const [featuredEngines, setFeaturedEngines] = useState<Locomotive[]>([]);
  const [featuredCoaches, setFeaturedCoaches] = useState<PassengerCoach[]>([]);
  const [trainTypes, setTrainTypes] = useState<TrainType[]>([]);
  const [selectedLocoCategory, setSelectedLocoCategory] = useState<string>('All');
  const [homeSearchQuery, setHomeSearchQuery] = useState('');

  const { isFavorite, toggleFavorite } = useFavorites();
  const { isEngineInCompare, toggleCompareEngine, isCoachInCompare, toggleCompareCoach } = useComparison();

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [statsData, enginesData, coachesData, trainsData] = await Promise.all([
          api.getStats(),
          api.getEngines(),
          api.getCoaches(),
          api.getTrainTypes(),
        ]);
        setStats(statsData);
        setFeaturedEngines(enginesData.data.slice(0, 6));
        setFeaturedCoaches(coachesData.data.slice(0, 4));
        setTrainTypes(trainsData.data.slice(0, 4));
      } catch (err) {
        console.error('Failed to load homepage data', err);
      }
    };
    loadHomeData();
  }, []);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (homeSearchQuery.trim()) {
      openSearch();
    }
  };

  const filteredEngines =
    selectedLocoCategory === 'All'
      ? featuredEngines
      : featuredEngines.filter((e) => e.category === selectedLocoCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 pb-16">
      {/* HERO SECTION - Vibrant Electric Blue Banner */}
      <section className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-3xl overflow-hidden p-8 sm:p-12 text-white shadow-xl">
        {/* Decorative background shape */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-15 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path fill="#FFF" d="M47,-62.1C58.3,-53.4,63.2,-36.1,65.7,-19.1C68.1,-2.2,68.2,14.4,61.4,28.2C54.6,42.1,40.9,53.2,25.6,58.8C10.3,64.4,-6.6,64.5,-22.4,59.3C-38.1,54.1,-52.7,43.5,-61.4,29.1C-70.1,14.7,-72.8,-3.5,-68.2,-19.2C-63.5,-34.9,-51.4,-48,-38,-56.1C-24.5,-64.1,-9.8,-67.2,4.3,-73.1C18.4,-79.1,35.7,-70.8,47,-62.1Z" transform="translate(100 100)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse" />
            <span>The Definitive Railway & Rolling Stock Encyclopedia</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Explore the Global <br />
            Railway Encyclopedia
          </h1>

          <p className="text-blue-100 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
            Detailed technical specifications, tractive curves, bogie suspension kinetics, and operational hierarchies of locomotives, coaches, and rolling stock worldwide.
          </p>

          {/* Quick Counter Chips */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-2.5 flex items-center gap-3 border border-white/20">
              <div className="text-2xl font-black text-white">{stats?.totalEngines ?? 12}+</div>
              <div className="text-[10px] uppercase font-bold leading-tight opacity-90">Locos<br />Cataloged</div>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-2.5 flex items-center gap-3 border border-white/20">
              <div className="text-2xl font-black text-white">{stats?.totalCoaches ?? 8}+</div>
              <div className="text-[10px] uppercase font-bold leading-tight opacity-90">Coach<br />Variants</div>
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-2.5 flex items-center gap-3 border border-white/20">
              <div className="text-2xl font-black text-amber-300">{stats?.highestHorsepower?.toLocaleString() ?? '22,900'}</div>
              <div className="text-[10px] uppercase font-bold leading-tight opacity-90">Max HP<br />Recorded</div>
            </div>
          </div>

          {/* Search bar inside Hero */}
          <div className="pt-2 max-w-xl">
            <form
              onSubmit={handleHeroSearch}
              onClick={openSearch}
              className="flex items-center bg-white dark:bg-slate-900 rounded-full p-1.5 shadow-2xl transition-all cursor-pointer group"
            >
              <div className="pl-3.5 pr-2 text-blue-600">
                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <input
                type="text"
                readOnly
                placeholder="Search locomotives (WAP-7), LHB coaches, BOXNHL wagons..."
                className="w-full bg-transparent text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none cursor-pointer"
              />
              <button
                type="button"
                onClick={openSearch}
                className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shrink-0 transition-transform hover:scale-105"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 2-COLUMN MAIN LAYOUT: Primary Rolling Stock & Aside Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main 8-Col Section */}
        <section className="lg:col-span-8 space-y-10">
          {/* SECTION 1: FEATURED LOCOMOTIVES */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-800 dark:text-white text-xl sm:text-2xl flex items-center gap-2.5">
                <span className="w-2.5 h-6 bg-red-500 rounded-full"></span>
                <span>Featured Locomotives</span>
              </h2>
              <button
                onClick={() => navigate('/engines')}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>View All Locos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Locomotive Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {featuredEngines.slice(0, 4).map((engine) => {
                const isFav = isFavorite(engine.id);
                const inCompare = isEngineInCompare(engine.id);
                const isElectric = engine.category.includes('Electric');

                return (
                  <div
                    key={engine.id}
                    className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md overflow-hidden flex flex-col justify-between transition-all duration-200"
                  >
                    <div>
                      {/* Image Header */}
                      <div className="relative h-40 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <img
                          src={engine.coverImage}
                          alt={engine.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2.5 left-2.5">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm ${
                            isElectric
                              ? 'bg-red-500 text-white'
                              : 'bg-emerald-600 text-white'
                          }`}>
                            {engine.category.split(' ')[0]} • {engine.horsepowerHP.toLocaleString()} HP
                          </span>
                        </div>
                        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                          <button
                            onClick={() => toggleCompareEngine(engine)}
                            className={`p-1.5 rounded-lg backdrop-blur-md ${
                              inCompare ? 'bg-blue-600 text-white' : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white'
                            }`}
                            title="Compare"
                          >
                            <Scale className="w-3.5 h-3.5" />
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
                            className={`p-1.5 rounded-lg backdrop-blur-md ${
                              isFav ? 'bg-red-500 text-white' : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white'
                            }`}
                            title="Bookmark"
                          >
                            <Bookmark className="w-3.5 h-3.5 fill-current" />
                          </button>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-extrabold text-base text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors">
                            {engine.classCode}
                          </h3>
                          <span className="text-xs text-slate-400 font-mono">{engine.wheelArrangement}</span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{engine.name}</p>
                        <div className="text-xs text-slate-600 dark:text-slate-300 pt-1 flex items-center gap-3">
                          <span>Top Speed: <strong className="text-blue-600 dark:text-blue-400">{engine.maxSpeedKmh} km/h</strong></span>
                          <span>•</span>
                          <span>Traction: <strong>{engine.tractionType.split(' ')[0]}</strong></span>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Button */}
                    <div className="p-4 pt-0">
                      <button
                        onClick={() => navigate(`/engines/${engine.id}`)}
                        className="w-full py-2 bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-750 text-blue-600 dark:text-blue-400 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>View Technical Specs</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 2: POPULAR COACHES */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-800 dark:text-white text-xl sm:text-2xl flex items-center gap-2.5">
                <span className="w-2.5 h-6 bg-yellow-500 rounded-full"></span>
                <span>Popular Coaches</span>
              </h2>
              <button
                onClick={() => navigate('/coaches')}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>View All Coaches</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {featuredCoaches.slice(0, 4).map((coach) => {
                const isFav = isFavorite(coach.id);
                const inCompare = isCoachInCompare(coach.id);

                return (
                  <div
                    key={coach.id}
                    className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md overflow-hidden flex flex-col justify-between transition-all duration-200"
                  >
                    <div>
                      <div className="relative h-40 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <img
                          src={coach.coverImage}
                          alt={coach.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2.5 left-2.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-600 text-white shadow-sm">
                            {coach.coachFamily.split(' ')[0]} • {coach.airConditioned ? 'AC' : 'Non-AC'}
                          </span>
                        </div>
                        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                          <button
                            onClick={() => toggleCompareCoach(coach)}
                            className={`p-1.5 rounded-lg backdrop-blur-md ${
                              inCompare ? 'bg-blue-600 text-white' : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white'
                            }`}
                            title="Compare"
                          >
                            <Scale className="w-3.5 h-3.5" />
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
                            className={`p-1.5 rounded-lg backdrop-blur-md ${
                              isFav ? 'bg-red-500 text-white' : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white'
                            }`}
                            title="Bookmark"
                          >
                            <Bookmark className="w-3.5 h-3.5 fill-current" />
                          </button>
                        </div>
                      </div>

                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-extrabold text-base text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors">
                            {coach.coachCode}
                          </h3>
                          <span className="text-xs text-amber-600 dark:text-amber-400 font-bold">{coach.seatingCapacity} Berths</span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{coach.name}</p>
                        <div className="text-xs text-slate-600 dark:text-slate-300 pt-1 flex items-center gap-3">
                          <span>Max Speed: <strong className="text-blue-600 dark:text-blue-400">{coach.maxSpeedKmh} km/h</strong></span>
                          <span>•</span>
                          <span>Bogie: <strong>{coach.bogieType.split(' ')[0]}</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 pt-0">
                      <button
                        onClick={() => navigate(`/coaches/${coach.id}`)}
                        className="w-full py-2 bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-750 text-blue-600 dark:text-blue-400 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>View Coach Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* INTERACTIVE DECODER CALLOUT */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 border border-slate-700/80 p-6 sm:p-8 text-white shadow-xl">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30">
                <GraduationCap className="w-4 h-4" />
                <span>Interactive Learning Tool</span>
              </div>
              <h3 className="text-2xl font-extrabold text-white">
                Learn to Decode Railway Engine Codes!
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Break down class nomenclature (Gauge, Motive Power, Service Duty, Series) with our real-time interactive decoder and Whyte Wheel Arrangement Quiz.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => navigate('/learn')}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-md transition-transform hover:scale-105 cursor-pointer"
                >
                  Launch Code Decoder & Quiz
                </button>
                <button
                  onClick={() => navigate('/compare')}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-colors cursor-pointer"
                >
                  Side-by-Side Compare
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ASIDE COLUMN: Quick Stats & Know Your Train */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Quick Stats Block - High Contrast Dark Slate from Design */}
          <div className="bg-slate-800 rounded-3xl p-6 text-white flex flex-col shadow-lg">
            <h3 className="text-base font-bold mb-4 flex items-center gap-2 text-white">
              <Gauge className="w-5 h-5 text-blue-400" />
              <span>Quick Stats</span>
            </h3>
            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-slate-400">Total Locomotives</span>
                <span className="font-semibold text-white">{stats?.totalEngines ?? 12} Cataloged</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-slate-400">Coach Variants</span>
                <span className="font-semibold text-white">{stats?.totalCoaches ?? 8} Variants</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-slate-400">Freight Wagons</span>
                <span className="font-semibold text-white">{stats?.totalWagons ?? 6} Types</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-slate-400">Data Reliability</span>
                <span className="font-semibold text-blue-400">99.9% IRS / UIC</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-slate-400">Database Status</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                  Live
                </span>
              </div>
            </div>
          </div>

          {/* Know Your Train Block from Design */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <span className="w-2 h-5 bg-purple-500 rounded-full"></span>
                <span>Know Your Train</span>
              </h3>
              <button
                onClick={() => navigate('/trains')}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
              >
                All
              </button>
            </div>

            <div className="space-y-4">
              <div
                onClick={() => navigate('/trains/train-vande-bharat')}
                className="flex gap-3 items-center p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <div className="w-11 h-11 bg-orange-100 dark:bg-orange-950/60 rounded-xl flex items-center justify-center shrink-0 text-orange-600 dark:text-orange-400 font-bold text-xs">
                  VB
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">Vande Bharat Express</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">Semi-high speed distributed EMU (160 km/h).</p>
                </div>
              </div>

              <div
                onClick={() => navigate('/trains/train-rajdhani')}
                className="flex gap-3 items-center p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <div className="w-11 h-11 bg-red-100 dark:bg-red-950/60 rounded-xl flex items-center justify-center shrink-0 text-red-600 dark:text-red-400 font-bold text-xs">
                  RJ
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">Rajdhani Express</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">Premium long-distance fully air-conditioned express.</p>
                </div>
              </div>

              <div
                onClick={() => navigate('/trains/train-vasuki')}
                className="flex gap-3 items-center p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <div className="w-11 h-11 bg-emerald-100 dark:bg-emerald-950/60 rounded-xl flex items-center justify-center shrink-0 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                  GDS
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">Super Vasuki Freight</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">Heavy-haul 295-wagon unit coal freight train.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate('/trains')}
              className="mt-5 w-full py-2.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              View Full Train Guide
            </button>
          </div>

          {/* Freight Wagons Quick Box */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-5 bg-emerald-500 rounded-full"></span>
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Freight Rolling Stock</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                BOXNHL coal hoppers, BTPN petroleum tankers, and intermodal container flats.
              </p>
            </div>
            <button
              onClick={() => navigate('/wagons')}
              className="mt-4 w-full py-2.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              Browse Freight Wagons
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
