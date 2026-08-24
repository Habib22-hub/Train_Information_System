import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Compass, 
  Bookmark, 
  Scale, 
  Share2, 
  Printer, 
  CheckCircle2, 
  Zap, 
  Gauge, 
  Flame, 
  Weight, 
  Globe, 
  SlidersHorizontal,
  ChevronRight,
  Info,
  Calendar,
  Building
} from 'lucide-react';
import { api } from '../services/apiService';
import { Locomotive } from '../types/railway';
import { useFavorites } from '../context/FavoritesContext';
import { useComparison } from '../context/ComparisonContext';
import { useToast } from '../context/ToastContext';

interface LocomotiveDetailPageProps {
  id: string;
  navigate: (path: string) => void;
}

export const LocomotiveDetailPage: React.FC<LocomotiveDetailPageProps> = ({ id, navigate }) => {
  const [engine, setEngine] = useState<Locomotive | null>(null);
  const [relatedEngines, setRelatedEngines] = useState<Locomotive[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const { isFavorite, toggleFavorite } = useFavorites();
  const { isEngineInCompare, toggleCompareEngine } = useComparison();
  const { showToast } = useToast();

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const data = await api.getEngineById(id);
        setEngine(data);
        setActiveImageIndex(0);

        // Fetch related engines in same category or manufacturer
        const all = await api.getEngines();
        const related = all.data.filter((e) => e.id !== id && (e.category === data.category || e.country === data.country)).slice(0, 3);
        setRelatedEngines(related);
      } catch (err) {
        console.error('Failed to load locomotive details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link Copied!', 'Locomotive specification URL copied to clipboard.', 'success');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center gap-3 text-slate-400">
        <div className="w-10 h-10 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-medium">Retrieving technical blueprints & specs...</p>
      </div>
    );
  }

  if (!engine) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <Compass className="w-16 h-16 mx-auto text-slate-600" />
        <h2 className="text-2xl font-bold text-white">Locomotive Not Found</h2>
        <p className="text-sm text-slate-400">The requested locomotive entry does not exist or has been modified.</p>
        <button
          onClick={() => navigate('/engines')}
          className="px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs"
        >
          Back to Locomotives Directory
        </button>
      </div>
    );
  }

  const isFav = isFavorite(engine.id);
  const inCompare = isEngineInCompare(engine.id);
  const images = engine.images && engine.images.length > 0 ? engine.images : [engine.coverImage];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Breadcrumb & Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <button onClick={() => navigate('/')} className="hover:text-blue-600 cursor-pointer">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigate('/engines')} className="hover:text-blue-600 cursor-pointer">Locomotives</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-blue-600 dark:text-blue-400 font-bold">{engine.classCode}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/engines')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 border border-slate-200 dark:border-slate-800 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Catalog</span>
          </button>
          <button
            onClick={() => toggleCompareEngine(engine)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors cursor-pointer ${
              inCompare
                ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-sm'
                : 'bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{inCompare ? 'In Comparison' : 'Compare'}</span>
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
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors cursor-pointer ${
              isFav
                ? 'bg-red-500 text-white border-red-500 shadow-sm'
                : 'bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 fill-current" />
            <span>{isFav ? 'Bookmarked' : 'Save'}</span>
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 cursor-pointer"
            title="Share Specifications Link"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handlePrint}
            className="p-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 cursor-pointer"
            title="Print Specification Sheet"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Hero & Gallery Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Photos */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-lg">
            <img
              src={images[activeImageIndex] || engine.coverImage}
              alt={engine.name}
              className="w-full h-full object-cover"
            />

            {/* Badges on image */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold shadow-md">
                {engine.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-mono border border-slate-700">
                {engine.wheelArrangement}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span className="bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl border border-slate-700 font-medium">
                {engine.country} • {engine.operator}
              </span>
              <span className="font-mono bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl border border-slate-700">
                Gauge: {engine.gauge.split(' ')[0]}
              </span>
            </div>
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div className="flex items-center gap-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx ? 'border-blue-600 scale-105 shadow-md' : 'border-slate-200 dark:border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Title, Overview & Primary Specs */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-red-500">Class Designation</span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">{engine.productionYear}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-800 dark:text-white tracking-tight">
              {engine.classCode}
            </h1>
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{engine.name}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {engine.shortDescription}
            </p>
          </div>

          {/* Key Metric Cards */}
          <div className="grid grid-cols-2 gap-3 font-mono">
            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-sans mb-1">
                <Flame className="w-4 h-4 text-red-500" />
                <span>Total Output</span>
              </div>
              <p className="text-xl font-bold text-red-500 dark:text-red-400">{engine.horsepowerHP.toLocaleString()} HP</p>
              <p className="text-[11px] text-slate-400 font-sans">{engine.powerKW.toLocaleString()} kW</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-sans mb-1">
                <Gauge className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Max Operating Speed</span>
              </div>
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{engine.maxSpeedKmh} km/h</p>
              <p className="text-[11px] text-slate-400 font-sans">{(engine.maxSpeedKmh * 0.621371).toFixed(0)} mph</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-sans mb-1">
                <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Starting Tractive Effort</span>
              </div>
              <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{engine.tractiveEffortKN} kN</p>
              <p className="text-[11px] text-slate-400 font-sans">{((engine.tractiveEffortKN * 1000) / 4.448).toFixed(0)} lbf</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-sans mb-1">
                <Weight className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Operating Weight</span>
              </div>
              <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{engine.weightTons} Tonnes</p>
              <p className="text-[11px] text-slate-400 font-sans">Axle load: {(engine.weightTons / 6).toFixed(1)} T</p>
            </div>
          </div>

          {/* Quick metadata */}
          <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-semibold">
                <Building className="w-3.5 h-3.5 text-blue-600" /> Manufacturer:
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200 text-right">{engine.manufacturer}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-semibold">
                <Zap className="w-3.5 h-3.5 text-blue-600" /> Fuel / Power System:
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200 text-right">{engine.fuelType}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-semibold">
                <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600" /> Traction Type:
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{engine.tractionType}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Comprehensive Overview Narrative */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <span>Historical & Engineering Overview</span>
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
          {engine.fullOverview || engine.shortDescription}
        </p>
      </div>

      {/* Key Features & Innovations Grid */}
      {engine.keyFeatures && engine.keyFeatures.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Notable Innovations & Engineering Features</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {engine.keyFeatures.map((feat, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
              >
                <div className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{feat}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Technical Specifications Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>Full Technical Specifications Sheet</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Verified mechanical, electrical, and pneumatic engineering ratings.</p>
          </div>
          <span className="text-xs font-mono text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-slate-950 px-3 py-1.5 rounded-xl border border-blue-200 dark:border-slate-800 font-bold">
            UIC / IRS Standard
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-xs">
          {Object.entries(engine.technicalSpecs || {}).map(([key, val]) => (
            <div
              key={key}
              className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80"
            >
              <span className="font-semibold text-slate-600 dark:text-slate-400">{key}</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200 text-right font-mono">{val}</span>
            </div>
          ))}
          <div className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
            <span className="font-semibold text-slate-600 dark:text-slate-400">Track Gauge</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200 text-right font-mono">{engine.gauge}</span>
          </div>
          <div className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
            <span className="font-semibold text-slate-600 dark:text-slate-400">Service Active Period</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200 text-right font-mono">{engine.servicePeriod}</span>
          </div>
        </div>
      </div>

      {/* Wheel Arrangement Visual Card */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1 text-center md:text-left">
          <span className="text-xs uppercase font-bold text-amber-300 tracking-wider">Wheel Configuration</span>
          <h3 className="text-2xl font-black text-white font-mono">{engine.wheelArrangement}</h3>
          <p className="text-xs text-blue-100 max-w-xl leading-relaxed">
            {engine.wheelArrangement.includes('Co-Co')
              ? 'Co-Co signifies two 3-axle bogies where every individual axle is driven by its own dedicated traction motor (6 powered axles).'
              : engine.wheelArrangement.includes('Bo-Bo')
              ? 'Bo-Bo signifies two 2-axle bogies with individual drive on each axle (4 powered axles for nimble track curving).'
              : 'Complex articulated or steam wheel arrangement engineered for optimal tractive adhesion and weight distribution.'}
          </p>
        </div>

        <button
          onClick={() => navigate('/learn')}
          className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-bold border border-white/30 shrink-0 cursor-pointer shadow-md"
        >
          Explore Wheel Notation Guide
        </button>
      </div>

      {/* Related Locomotives */}
      {relatedEngines.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Related & Similar Class Locomotives</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedEngines.map((rel) => (
              <div
                key={rel.id}
                onClick={() => navigate(`/engines/${rel.id}`)}
                className="group bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 cursor-pointer transition-all flex items-center gap-3 shadow-sm"
              >
                <img
                  src={rel.coverImage}
                  alt={rel.name}
                  className="w-14 h-14 rounded-xl object-cover bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0"
                />
                <div className="truncate">
                  <span className="font-bold text-sm text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors block truncate">
                    {rel.classCode}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">{rel.name}</span>
                  <span className="text-[10px] text-red-500 font-mono font-semibold">{rel.horsepowerHP} HP • {rel.maxSpeedKmh} km/h</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
