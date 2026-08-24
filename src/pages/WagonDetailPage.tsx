import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Box, 
  Bookmark, 
  Share2, 
  Printer, 
  CheckCircle2, 
  Weight, 
  Gauge, 
  Layers, 
  SlidersHorizontal,
  ChevronRight,
  Package,
  Cpu
} from 'lucide-react';
import { api } from '../services/apiService';
import { GoodsWagon } from '../types/railway';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';

interface WagonDetailPageProps {
  id: string;
  navigate: (path: string) => void;
}

export const WagonDetailPage: React.FC<WagonDetailPageProps> = ({ id, navigate }) => {
  const [wagon, setWagon] = useState<GoodsWagon | null>(null);
  const [loading, setLoading] = useState(true);

  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  useEffect(() => {
    const fetchWagon = async () => {
      setLoading(true);
      try {
        const data = await api.getWagonById(id);
        setWagon(data);
      } catch (err) {
        console.error('Failed to load wagon details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchWagon();
  }, [id]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link Copied!', 'Wagon specification URL copied.', 'success');
    }
  };

  const handlePrint = () => window.print();

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center gap-3 text-slate-400">
        <div className="w-10 h-10 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-medium">Retrieving freight wagon payload schematics...</p>
      </div>
    );
  }

  if (!wagon) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <Box className="w-16 h-16 mx-auto text-slate-600" />
        <h2 className="text-2xl font-bold text-white">Wagon Not Found</h2>
        <button onClick={() => navigate('/wagons')} className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs">
          Back to Wagons
        </button>
      </div>
    );
  }

  const isFav = isFavorite(wagon.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <button onClick={() => navigate('/')} className="hover:text-white">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigate('/wagons')} className="hover:text-white">Freight Wagons</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-emerald-400 font-bold">{wagon.wagonCode}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/wagons')}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1.5 border border-slate-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Wagons</span>
          </button>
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
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
              isFav ? 'bg-red-600 text-white' : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 fill-current" />
            <span>{isFav ? 'Bookmarked' : 'Save'}</span>
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handlePrint}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Hero & Media */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl">
            <img
              src={wagon.coverImage}
              alt={wagon.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full bg-emerald-950/90 text-emerald-300 text-xs font-bold border border-emerald-500/30 backdrop-blur-md">
                {wagon.category}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
              <span className="bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800">
                Bogie: {wagon.bogieType}
              </span>
              <span className="font-mono bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800">
                Length: {wagon.lengthMeters} m
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Freight Wagon Code</span>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {wagon.wagonCode}
            </h1>
            <p className="text-sm font-semibold text-emerald-300">{wagon.name}</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {wagon.description}
            </p>
          </div>

          {/* Metric Grid */}
          <div className="grid grid-cols-2 gap-3 font-mono">
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 shadow-md">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-sans mb-1">
                <Weight className="w-4 h-4 text-emerald-400" />
                <span>Payload Capacity</span>
              </div>
              <p className="text-xl font-bold text-emerald-400">{wagon.carryingCapacityTons} Tonnes</p>
              <p className="text-[11px] text-slate-500 font-sans">High-capacity axle loading</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 shadow-md">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-sans mb-1">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>Tare (Empty) Weight</span>
              </div>
              <p className="text-xl font-bold text-amber-400">{wagon.tareWeightTons} Tonnes</p>
              <p className="text-[11px] text-slate-500 font-sans">Gross: {wagon.grossWeightTons} T</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 shadow-md">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-sans mb-1">
                <Gauge className="w-4 h-4 text-blue-400" />
                <span>Loaded Speed</span>
              </div>
              <p className="text-xl font-bold text-blue-400">{wagon.maxSpeedKmh} km/h</p>
              <p className="text-[11px] text-slate-500 font-sans">DFC Rated</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 shadow-md">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-sans mb-1">
                <Cpu className="w-4 h-4 text-purple-400" />
                <span>Brake Technology</span>
              </div>
              <p className="text-xs font-bold text-purple-300 font-sans leading-tight">
                {wagon.brakeSystem.split('(')[0]}
              </p>
            </div>
          </div>

          <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Main Industrial Usage:</span>
              <span className="font-semibold text-slate-200">{wagon.mainUsage}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Discharge Method:</span>
              <span className="font-semibold text-slate-200">{wagon.dischargeType}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cargo Compatibility */}
      <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 shadow-xl space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Package className="w-5 h-5 text-emerald-400" />
          <span>Suitable Cargo & Bulk Materials</span>
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {wagon.suitableCargo.map((item, idx) => (
            <span
              key={idx}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-medium text-slate-300"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Technical Specs */}
      <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 shadow-xl space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-blue-400" />
          <span>Wagon Engineering & Dimensional Specifications</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-xs">
          {Object.entries(wagon.technicalSpecs || {}).map(([k, v]) => (
            <div key={k} className="flex items-center justify-between py-2.5 px-3 rounded-lg bg-slate-950/60 border border-slate-800">
              <span className="text-slate-400 font-medium">{k}</span>
              <span className="text-slate-200 font-semibold font-mono text-right">{v}</span>
            </div>
          ))}
          <div className="flex items-center justify-between py-2.5 px-3 rounded-lg bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 font-medium">Bogie Type</span>
            <span className="text-slate-200 font-semibold font-mono">{wagon.bogieType}</span>
          </div>
          <div className="flex items-center justify-between py-2.5 px-3 rounded-lg bg-slate-950/60 border border-slate-800">
            <span className="text-slate-400 font-medium">Coupler Assembly</span>
            <span className="text-slate-200 font-semibold font-mono">{wagon.couplerType}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
