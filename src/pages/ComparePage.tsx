import React, { useState, useEffect } from 'react';
import { 
  Scale, 
  Plus, 
  Trash2, 
  X, 
  ArrowRight, 
  Compass, 
  Layers, 
  CheckCircle2, 
  Flame, 
  Gauge, 
  Zap, 
  Weight 
} from 'lucide-react';
import { api } from '../services/apiService';
import { Locomotive, PassengerCoach } from '../types/railway';
import { useComparison } from '../context/ComparisonContext';

interface ComparePageProps {
  navigate: (path: string) => void;
}

export const ComparePage: React.FC<ComparePageProps> = ({ navigate }) => {
  const {
    compareEngines,
    compareCoaches,
    activeType,
    setActiveType,
    addEngineToCompare,
    removeEngineFromCompare,
    clearCompareEngines,
    addCoachToCompare,
    removeCoachFromCompare,
    clearCompareCoaches,
  } = useComparison();

  const [allEngines, setAllEngines] = useState<Locomotive[]>([]);
  const [allCoaches, setAllCoaches] = useState<PassengerCoach[]>([]);
  const [selectorOpen, setSelectorOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [engRes, coachRes] = await Promise.all([api.getEngines(), api.getCoaches()]);
        setAllEngines(engRes.data);
        setAllCoaches(coachRes.data);
      } catch (err) {
        console.error('Failed to load data for compare', err);
      }
    };
    fetchData();
  }, []);

  const isEngine = activeType === 'ENGINE';

  // Find max values for visual bars
  const maxHp = Math.max(...compareEngines.map((e) => e.horsepowerHP), 1);
  const maxSpeed = Math.max(...compareEngines.map((e) => e.maxSpeedKmh), 1);
  const maxTe = Math.max(...compareEngines.map((e) => e.tractiveEffortKN), 1);

  const maxCoachCap = Math.max(...compareCoaches.map((c) => c.seatingCapacity), 1);
  const maxCoachSpeed = Math.max(...compareCoaches.map((c) => c.maxSpeedKmh), 1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-bold border border-blue-200 dark:border-blue-800 mb-2">
            <Scale className="w-4 h-4" />
            <span>Technical Comparator</span>
          </div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-white">Side-by-Side Rolling Stock Comparison</h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Compare horsepower curves, tractive efforts, bogie kinematics, and braking technologies.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setActiveType('ENGINE')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeType === 'ENGINE'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Locomotives ({compareEngines.length})</span>
          </button>
          <button
            onClick={() => setActiveType('COACH')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeType === 'COACH'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Coaches ({compareCoaches.length})</span>
          </button>
        </div>
      </div>

      {/* LOCOMOTIVE COMPARISON SECTION */}
      {isEngine && (
        <div className="space-y-6">
          {/* Top Slot Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[0, 1, 2].map((index) => {
              const engine = compareEngines[index];

              if (engine) {
                return (
                  <div
                    key={engine.id}
                    className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col justify-between space-y-3"
                  >
                    <button
                      onClick={() => removeEngineFromCompare(engine.id)}
                      className="absolute top-3 right-3 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-950 text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 transition-colors cursor-pointer"
                      title="Remove from comparison"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-3">
                      <img
                        src={engine.coverImage}
                        alt={engine.name}
                        className="w-16 h-16 rounded-xl object-cover bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shrink-0"
                      />
                      <div className="truncate pr-6">
                        <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 uppercase">{engine.category}</span>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white truncate">{engine.classCode}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{engine.name}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => navigate(`/engines/${engine.id}`)}
                      className="w-full py-2 rounded-xl bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-750 text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>View Full Page</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                );
              }

              return (
                <div
                  key={index}
                  className="bg-white/50 dark:bg-slate-900/40 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3 min-h-[140px]"
                >
                  <Compass className="w-8 h-8 text-slate-400 dark:text-slate-600" />
                  <div>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Select Slot #{index + 1}</span>
                    <span className="text-[11px] text-slate-400">Add an engine to compare specs</span>
                  </div>
                  <div className="w-full">
                    <select
                      onChange={(e) => {
                        const sel = allEngines.find((eng) => eng.id === e.target.value);
                        if (sel) addEngineToCompare(sel);
                      }}
                      defaultValue=""
                      className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="" disabled>
                        + Choose Locomotive...
                      </option>
                      {allEngines
                        .filter((eng) => !compareEngines.some((c) => c.id === eng.id))
                        .map((eng) => (
                          <option key={eng.id} value={eng.id}>
                            {eng.classCode} - {eng.name} ({eng.horsepowerHP} HP)
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Comparison Table */}
          {compareEngines.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
              <div className="p-4 bg-slate-50 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Side-by-Side Parameter Matrix
                </span>
                <button
                  onClick={clearCompareEngines}
                  className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {/* Horsepower Row */}
                    <tr className="bg-slate-50/50 dark:bg-slate-950/40">
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400 w-1/4">Horsepower (Power)</td>
                      {compareEngines.map((e) => (
                        <td key={e.id} className="p-4 font-mono font-bold text-red-500 dark:text-red-400 text-sm">
                          {e.horsepowerHP.toLocaleString()} HP
                          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                            <div
                              className="bg-red-500 h-full rounded-full"
                              style={{ width: `${(e.horsepowerHP / maxHp) * 100}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-sans text-slate-400 block mt-1">{e.powerKW.toLocaleString()} kW</span>
                        </td>
                      ))}
                    </tr>

                    {/* Speed Row */}
                    <tr>
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Max Speed</td>
                      {compareEngines.map((e) => (
                        <td key={e.id} className="p-4 font-mono font-bold text-blue-600 dark:text-blue-400 text-sm">
                          {e.maxSpeedKmh} km/h
                          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                            <div
                              className="bg-blue-600 h-full rounded-full"
                              style={{ width: `${(e.maxSpeedKmh / maxSpeed) * 100}%` }}
                            />
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Tractive Effort */}
                    <tr className="bg-slate-50/50 dark:bg-slate-950/40">
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Tractive Effort</td>
                      {compareEngines.map((e) => (
                        <td key={e.id} className="p-4 font-mono font-bold text-emerald-600 dark:text-emerald-400 text-sm">
                          {e.tractiveEffortKN} kN
                          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                            <div
                              className="bg-emerald-600 h-full rounded-full"
                              style={{ width: `${(e.tractiveEffortKN / maxTe) * 100}%` }}
                            />
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Wheel Arrangement */}
                    <tr>
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Wheel Arrangement (UIC/Whyte)</td>
                      {compareEngines.map((e) => (
                        <td key={e.id} className="p-4 font-mono text-slate-800 dark:text-slate-200 font-semibold">
                          {e.wheelArrangement}
                        </td>
                      ))}
                    </tr>

                    {/* Traction & Fuel */}
                    <tr className="bg-slate-50/50 dark:bg-slate-950/40">
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Fuel & Power System</td>
                      {compareEngines.map((e) => (
                        <td key={e.id} className="p-4 text-slate-800 dark:text-slate-200 font-medium">
                          {e.fuelType}
                        </td>
                      ))}
                    </tr>

                    {/* Weight */}
                    <tr>
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Operating Weight</td>
                      {compareEngines.map((e) => (
                        <td key={e.id} className="p-4 font-mono text-slate-800 dark:text-slate-200">
                          {e.weightTons} Tonnes
                        </td>
                      ))}
                    </tr>

                    {/* Manufacturer & Country */}
                    <tr className="bg-slate-50/50 dark:bg-slate-950/40">
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Manufacturer & Origin</td>
                      {compareEngines.map((e) => (
                        <td key={e.id} className="p-4 text-slate-800 dark:text-slate-200">
                          <strong>{e.manufacturer}</strong> ({e.country})
                        </td>
                      ))}
                    </tr>

                    {/* Gauge */}
                    <tr>
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Track Gauge</td>
                      {compareEngines.map((e) => (
                        <td key={e.id} className="p-4 font-mono text-slate-700 dark:text-slate-300">
                          {e.gauge}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* COACH COMPARISON SECTION */}
      {!isEngine && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[0, 1, 2].map((index) => {
              const coach = compareCoaches[index];

              if (coach) {
                return (
                  <div
                    key={coach.id}
                    className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col justify-between space-y-3"
                  >
                    <button
                      onClick={() => removeCoachFromCompare(coach.id)}
                      className="absolute top-3 right-3 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-950 text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-3">
                      <img
                        src={coach.coverImage}
                        alt={coach.name}
                        className="w-16 h-16 rounded-xl object-cover bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shrink-0"
                      />
                      <div className="truncate pr-6">
                        <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 uppercase">{coach.coachFamily}</span>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white truncate">{coach.coachCode}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{coach.name}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => navigate(`/coaches/${coach.id}`)}
                      className="w-full py-2 rounded-xl bg-slate-50 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-slate-750 text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>View Specs</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                );
              }

              return (
                <div
                  key={index}
                  className="bg-white/50 dark:bg-slate-900/40 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-3 min-h-[140px]"
                >
                  <Layers className="w-8 h-8 text-slate-400 dark:text-slate-600" />
                  <div>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Coach Slot #{index + 1}</span>
                    <span className="text-[11px] text-slate-400">Pick a passenger coach to compare</span>
                  </div>
                  <div className="w-full">
                    <select
                      onChange={(e) => {
                        const sel = allCoaches.find((c) => c.id === e.target.value);
                        if (sel) addCoachToCompare(sel);
                      }}
                      defaultValue=""
                      className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-2 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="" disabled>
                        + Choose Coach...
                      </option>
                      {allCoaches
                        .filter((c) => !compareCoaches.some((cc) => cc.id === c.id))
                        .map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.coachCode} - {c.name} ({c.seatingCapacity} berths)
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Coach Table */}
          {compareCoaches.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
              <div className="p-4 bg-slate-50 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Coach Specification Matrix
                </span>
                <button
                  onClick={clearCompareCoaches}
                  className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    <tr className="bg-slate-50/50 dark:bg-slate-950/40">
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400 w-1/4">Berth / Seating Capacity</td>
                      {compareCoaches.map((c) => (
                        <td key={c.id} className="p-4 font-mono font-bold text-red-500 dark:text-red-400 text-sm">
                          {c.seatingCapacity} Passengers
                          <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                            <div
                              className="bg-red-500 h-full rounded-full"
                              style={{ width: `${(c.seatingCapacity / maxCoachCap) * 100}%` }}
                            />
                          </div>
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Max Permissible Speed</td>
                      {compareCoaches.map((c) => (
                        <td key={c.id} className="p-4 font-mono font-bold text-blue-600 dark:text-blue-400 text-sm">
                          {c.maxSpeedKmh} km/h
                        </td>
                      ))}
                    </tr>

                    <tr className="bg-slate-50/50 dark:bg-slate-950/40">
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Coach Family</td>
                      {compareCoaches.map((c) => (
                        <td key={c.id} className="p-4 font-semibold text-slate-800 dark:text-slate-200">
                          {c.coachFamily}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Bogie Suspension</td>
                      {compareCoaches.map((c) => (
                        <td key={c.id} className="p-4 text-slate-700 dark:text-slate-300">
                          {c.bogieType}
                        </td>
                      ))}
                    </tr>

                    <tr className="bg-slate-50/50 dark:bg-slate-950/40">
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Coupler Mechanism</td>
                      {compareCoaches.map((c) => (
                        <td key={c.id} className="p-4 text-slate-700 dark:text-slate-300">
                          {c.couplerType}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Air Conditioning</td>
                      {compareCoaches.map((c) => (
                        <td key={c.id} className="p-4 font-semibold text-blue-600 dark:text-blue-400">
                          {c.airConditioned ? 'Fully Air-Conditioned' : 'Non-AC'}
                        </td>
                      ))}
                    </tr>

                    <tr className="bg-slate-50/50 dark:bg-slate-950/40">
                      <td className="p-4 font-bold text-slate-600 dark:text-slate-400">Length & Tare Weight</td>
                      {compareCoaches.map((c) => (
                        <td key={c.id} className="p-4 font-mono text-slate-700 dark:text-slate-300">
                          {c.lengthMeters}m • {c.tareWeightTons} Tonnes
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
