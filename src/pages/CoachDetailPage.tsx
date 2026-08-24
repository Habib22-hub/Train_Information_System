import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Layers, 
  Bookmark, 
  Scale, 
  Share2, 
  Printer, 
  CheckCircle2, 
  Users, 
  Gauge, 
  Wind, 
  ShieldCheck, 
  SlidersHorizontal,
  ChevronRight,
  Info,
  Maximize2,
  Lock
} from 'lucide-react';
import { api } from '../services/apiService';
import { PassengerCoach } from '../types/railway';
import { useFavorites } from '../context/FavoritesContext';
import { useComparison } from '../context/ComparisonContext';
import { useToast } from '../context/ToastContext';

interface CoachDetailPageProps {
  id: string;
  navigate: (path: string) => void;
}

export const CoachDetailPage: React.FC<CoachDetailPageProps> = ({ id, navigate }) => {
  const [coach, setCoach] = useState<PassengerCoach | null>(null);
  const [relatedCoaches, setRelatedCoaches] = useState<PassengerCoach[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const { isFavorite, toggleFavorite } = useFavorites();
  const { isCoachInCompare, toggleCompareCoach } = useComparison();
  const { showToast } = useToast();

  useEffect(() => {
    const fetchCoach = async () => {
      setLoading(true);
      try {
        const data = await api.getCoachById(id);
        setCoach(data);
        setActiveImageIndex(0);

        const all = await api.getCoaches();
        const related = all.data.filter((c) => c.id !== id && c.coachFamily === data.coachFamily).slice(0, 3);
        setRelatedCoaches(related);
      } catch (err) {
        console.error('Failed to load coach details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCoach();
  }, [id]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link Copied!', 'Coach specification URL copied to clipboard.', 'success');
    }
  };

  const handlePrint = () => window.print();

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center gap-3 text-slate-400">
        <div className="w-10 h-10 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-medium">Retrieving passenger coach schematics...</p>
      </div>
    );
  }

  if (!coach) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <Layers className="w-16 h-16 mx-auto text-slate-600" />
        <h2 className="text-2xl font-bold text-white">Coach Not Found</h2>
        <p className="text-sm text-slate-400">The requested coach specification entry is unavailable.</p>
        <button
          onClick={() => navigate('/coaches')}
          className="px-5 py-2.5 rounded-xl bg-blue-500 text-white font-bold text-xs"
        >
          Return to Coaches Directory
        </button>
      </div>
    );
  }

  const isFav = isFavorite(coach.id);
  const inCompare = isCoachInCompare(coach.id);
  const images = coach.images && coach.images.length > 0 ? coach.images : [coach.coverImage];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <button onClick={() => navigate('/')} className="hover:text-blue-600 cursor-pointer">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigate('/coaches')} className="hover:text-blue-600 cursor-pointer">Coaches</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-blue-600 dark:text-blue-400 font-bold">{coach.coachCode}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/coaches')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 border border-slate-200 dark:border-slate-800 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Coaches</span>
          </button>
          <button
            onClick={() => toggleCompareCoach(coach)}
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
                id: coach.id,
                type: 'COACH',
                title: coach.name,
                code: coach.coachCode,
                category: coach.category,
                coverImage: coach.coverImage,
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
            title="Share Link"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handlePrint}
            className="p-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 cursor-pointer"
            title="Print Specification"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Hero & Media */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-3">
          <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-lg">
            <img
              src={images[activeImageIndex] || coach.coverImage}
              alt={coach.name}
              className="w-full h-full object-cover"
            />

            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold shadow-md">
                {coach.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-mono border border-slate-700">
                {coach.coachFamily}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span className="bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl border border-slate-700 font-medium">
                {coach.country} • {coach.operator}
              </span>
              <span className="font-mono bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl border border-slate-700">
                Coupler: {coach.couplerType.split(' ')[0]}
              </span>
            </div>
          </div>
        </div>

        {/* Right Info */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-red-500">Coach Code & Type</span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-800 dark:text-white tracking-tight">
              {coach.coachCode}
            </h1>
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{coach.name}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {coach.description}
            </p>
          </div>

          {/* Metric Grid */}
          <div className="grid grid-cols-2 gap-3 font-mono">
            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-sans mb-1">
                <Users className="w-4 h-4 text-red-500" />
                <span>Seating / Berths</span>
              </div>
              <p className="text-xl font-bold text-red-500 dark:text-red-400">{coach.seatingCapacity} Passengers</p>
              <p className="text-[11px] text-slate-400 font-sans">{coach.usage}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-sans mb-1">
                <Gauge className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Operating Speed</span>
              </div>
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{coach.maxSpeedKmh} km/h</p>
              <p className="text-[11px] text-slate-400 font-sans">High-Speed Certified</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-sans mb-1">
                <Maximize2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Dimensions (L×W×H)</span>
              </div>
              <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">{coach.lengthMeters} × {coach.widthMeters}m</p>
              <p className="text-[11px] text-slate-400 font-sans">Height: {coach.heightMeters}m</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-sans mb-1">
                <Wind className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Air Conditioning</span>
              </div>
              <p className="text-base font-bold text-indigo-600 dark:text-indigo-400">
                {coach.airConditioned ? 'Fully AC (RMPU)' : 'Ventilated Non-AC'}
              </p>
              <p className="text-[11px] text-slate-400 font-sans">Tare: {coach.tareWeightTons} Tonnes</p>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">Manufacturer:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{coach.manufacturer}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">Bogie Suspension:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{coach.bogieType}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">Coupler:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{coach.couplerType}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interior & Passenger Experience */}
      {coach.interiorFeatures && coach.interiorFeatures.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span>Interior Layout & Passenger Amenities</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {coach.interiorFeatures.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 text-xs text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Safety & Crashworthiness Architecture */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white rounded-3xl p-8 shadow-xl space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-300" />
          <span>Safety, Bogies & Crashworthiness Design</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 space-y-1">
            <span className="font-bold text-amber-300 block">Anti-Telescopic Body Shell</span>
            <p className="text-blue-100 leading-relaxed">Stainless steel crumple zones absorb kinetic impact and prevent coach overriding/climbing in collisions.</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 space-y-1">
            <span className="font-bold text-blue-200 block">CBC Tightlock Couplers</span>
            <p className="text-blue-100 leading-relaxed">Interlocking Centre Buffer Couplers prevent rake derailment separation and coach pileups.</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 space-y-1">
            <span className="font-bold text-emerald-300 block">Disc Brakes with WSP</span>
            <p className="text-blue-100 leading-relaxed">Axle-mounted pneumatic disc brakes with Wheel Slide Protection (WSP) prevent wheel lock and skidding.</p>
          </div>
        </div>
      </div>

      {/* Full Specs Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>Full Engineering Specification Sheet</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Dimensional blueprints, shell alloys, and pneumatic data.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-xs">
          {Object.entries(coach.technicalSpecs || {}).map(([k, v]) => (
            <div key={k} className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
              <span className="text-slate-600 dark:text-slate-400 font-medium">{k}</span>
              <span className="text-slate-800 dark:text-slate-200 font-semibold font-mono text-right">{v}</span>
            </div>
          ))}
          <div className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <span className="text-slate-600 dark:text-slate-400 font-medium">Coach Family Standard</span>
            <span className="text-slate-800 dark:text-slate-200 font-semibold font-mono">{coach.coachFamily}</span>
          </div>
        </div>
      </div>

      {/* Related coaches */}
      {relatedCoaches.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Related Coaches in Same Family</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedCoaches.map((rel) => (
              <div
                key={rel.id}
                onClick={() => navigate(`/coaches/${rel.id}`)}
                className="group bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 cursor-pointer transition-all flex items-center gap-3 shadow-sm"
              >
                <img
                  src={rel.coverImage}
                  alt={rel.name}
                  className="w-14 h-14 rounded-xl object-cover bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shrink-0"
                />
                <div className="truncate">
                  <span className="font-bold text-sm text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors block truncate">
                    {rel.coachCode}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">{rel.name}</span>
                  <span className="text-[10px] text-red-500 font-mono font-semibold">Capacity: {rel.seatingCapacity} berths</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
