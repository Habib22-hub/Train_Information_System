import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Train, 
  Share2, 
  Printer, 
  CheckCircle2, 
  Gauge, 
  Award, 
  Clock, 
  MapPin, 
  ChevronRight,
  Zap,
  Layers
} from 'lucide-react';
import { api } from '../services/apiService';
import { TrainType } from '../types/railway';
import { useToast } from '../context/ToastContext';

interface TrainTypeDetailPageProps {
  id: string;
  navigate: (path: string) => void;
}

export const TrainTypeDetailPage: React.FC<TrainTypeDetailPageProps> = ({ id, navigate }) => {
  const [train, setTrain] = useState<TrainType | null>(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    const fetchTrain = async () => {
      setLoading(true);
      try {
        const data = await api.getTrainTypeById(id);
        setTrain(data);
      } catch (err) {
        console.error('Failed to load train type details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrain();
  }, [id]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link Copied!', 'Train dossier URL copied.', 'success');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center gap-3 text-slate-400">
        <div className="w-10 h-10 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-medium">Retrieving train operation profile...</p>
      </div>
    );
  }

  if (!train) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <Train className="w-16 h-16 mx-auto text-slate-600" />
        <h2 className="text-2xl font-bold text-white">Train Classification Not Found</h2>
        <button onClick={() => navigate('/trains')} className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-bold text-xs">
          Return to Trains Section
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Top Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <button onClick={() => navigate('/')} className="hover:text-white">Home</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigate('/trains')} className="hover:text-white">Train Types</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-purple-400 font-bold">{train.name}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/trains')}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1.5 border border-slate-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Train Types</span>
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => window.print()}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl">
            <img
              src={train.coverImage}
              alt={train.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-purple-950/90 text-purple-300 text-xs font-bold border border-purple-500/30 backdrop-blur-md">
                {train.category}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
              <span className="bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800 font-mono">
                Speed: {train.speedRangeKmh}
              </span>
              <span className="bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800">
                Introduced: {train.introducedYear}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-400">Train Classification</span>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {train.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {train.shortDescription}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono">
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 shadow-md">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-sans mb-1">
                <Gauge className="w-4 h-4 text-purple-400" />
                <span>Speed Bracket</span>
              </div>
              <p className="text-lg font-bold text-purple-300">{train.speedRangeKmh}</p>
              <p className="text-[11px] text-slate-500 font-sans">High priority path</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 shadow-md">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-sans mb-1">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Track Priority</span>
              </div>
              <p className="text-lg font-bold text-amber-400">{train.priorityLevel}</p>
              <p className="text-[11px] text-slate-500 font-sans">Signals Preempted</p>
            </div>
          </div>

          <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Typical Rake Makeup:</span>
              <span className="font-semibold text-slate-200 text-right">{train.typicalComposition}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Propulsion & Hauling:</span>
              <span className="font-semibold text-slate-200 text-right">{train.motivePower}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full Narrative */}
      <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 shadow-xl space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Train className="w-5 h-5 text-purple-400" />
          <span>Operational Architecture & Heritage</span>
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
          {train.fullOverview}
        </p>
      </div>

      {/* Passenger Amenities & Key Features */}
      {train.keyAmenities && train.keyAmenities.length > 0 && (
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 shadow-xl space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-purple-400" />
            <span>Key Passenger Experience & Onboard Tech</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {train.keyAmenities.map((am, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span>{am}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Famous Routes */}
      {train.famousRoutes && train.famousRoutes.length > 0 && (
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 shadow-xl space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-amber-400" />
            <span>Notable Corridors & Iconic Services</span>
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {train.famousRoutes.map((route, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-amber-300 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>{route}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
