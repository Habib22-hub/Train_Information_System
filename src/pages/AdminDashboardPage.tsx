import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Plus, 
  Edit3, 
  Trash2, 
  RotateCcw, 
  Search, 
  Compass, 
  Layers, 
  Box, 
  Train, 
  Activity, 
  CheckCircle2, 
  X, 
  Save, 
  Image as ImageIcon,
  LogOut
} from 'lucide-react';
import { api } from '../services/apiService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Locomotive, PassengerCoach, GoodsWagon, TrainType, ActivityLog, AppStats } from '../types/railway';

interface AdminDashboardPageProps {
  navigate: (path: string) => void;
}

type AdminTab = 'ENGINES' | 'COACHES' | 'WAGONS' | 'TRAINS' | 'LOGS';

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ navigate }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<AdminTab>('ENGINES');
  const [stats, setStats] = useState<AppStats | null>(null);
  const [engines, setEngines] = useState<Locomotive[]>([]);
  const [coaches, setCoaches] = useState<PassengerCoach[]>([]);
  const [wagons, setWagons] = useState<GoodsWagon[]>([]);
  const [trains, setTrains] = useState<TrainType[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [modalType, setModalType] = useState<AdminTab>('ENGINES');

  // Form State for generic item
  const [formData, setFormData] = useState<any>({});

  const reloadData = async () => {
    setLoading(true);
    try {
      const [statsData, engRes, coachRes, wagonRes, trainRes, logRes] = await Promise.all([
        api.getStats(),
        api.getEngines(),
        api.getCoaches(),
        api.getWagons(),
        api.getTrainTypes(),
        api.getActivityLogs(),
      ]);
      setStats(statsData);
      setEngines(engRes.data);
      setCoaches(coachRes.data);
      setWagons(wagonRes.data);
      setTrains(trainRes.data);
      setLogs(logRes);
    } catch (err) {
      console.error('Failed to load admin data', err);
      showToast('Error', 'Failed to retrieve records from server.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
      return;
    }
    reloadData();
  }, [isAuthenticated]);

  // Handle Delete
  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${name}"?`)) return;

    try {
      if (activeTab === 'ENGINES') await api.deleteEngine(id);
      else if (activeTab === 'COACHES') await api.deleteCoach(id);
      else if (activeTab === 'WAGONS') await api.deleteWagon(id);
      else if (activeTab === 'TRAINS') await api.deleteTrainType(id);

      showToast('Deleted', `"${name}" removed successfully.`, 'success');
      reloadData();
    } catch (err: any) {
      showToast('Deletion Failed', err.message || 'Failed to delete record.', 'error');
    }
  };

  // Handle Reset DB
  const handleResetDb = async () => {
    if (!window.confirm('Reset database to factory original seed specifications? All custom changes will be overwritten.')) return;

    try {
      await api.resetDatabase();
      showToast('Database Reset', 'All encyclopedia specifications restored to factory state.', 'info');
      reloadData();
    } catch (err: any) {
      showToast('Reset Failed', err.message, 'error');
    }
  };

  // Open Create Modal
  const openCreateModal = (type: AdminTab) => {
    setModalType(type);
    setEditingItem(null);

    if (type === 'ENGINES') {
      setFormData({
        classCode: 'WAP-8',
        name: 'Electric Passenger Locomotive',
        category: 'Electric Locomotive',
        horsepowerHP: 7000,
        powerKW: 5220,
        maxSpeedKmh: 180,
        tractiveEffortKN: 360,
        wheelArrangement: 'Co-Co',
        tractionType: '25 kV AC 50Hz',
        fuelType: 'Electric Catenary (25 kV AC)',
        manufacturer: 'CLW (Chittaranjan Locomotive Works)',
        country: 'India',
        operator: 'Indian Railways',
        gauge: 'Broad Gauge (1,676 mm)',
        productionYear: '2025–Present',
        servicePeriod: 'Active Production',
        weightTons: 123,
        shortDescription: 'High-speed passenger locomotive engineered for aerodynamic intercity express service.',
        fullOverview: 'Equipped with next-generation IGBT propulsion and dual-cab regenerative braking.',
        coverImage: 'https://images.unsplash.com/photo-1515165562839-978bbcf18277?w=1200&auto=format&fit=crop&q=80',
        images: ['https://images.unsplash.com/photo-1515165562839-978bbcf18277?w=1200&auto=format&fit=crop&q=80'],
        keyFeatures: ['7,000 HP IGBT water-cooled converter', 'Aerodynamic composite cab', 'Head-On-Generation (HOG) dual 2x500 kVA'],
        technicalSpecs: {
          'Transformer Rating': '7775 kVA High Efficiency',
          'Brake System': 'Computer Controlled Brake (CCB 2.0)',
          'Traction Motors': '6x 3-Phase Asynchronous AC (870 kW each)',
        },
        tags: ['Electric', 'Passenger', 'WAP-8', 'Broad Gauge'],
      });
    } else if (type === 'COACHES') {
      setFormData({
        coachCode: 'LWACCN-X',
        name: 'AC 3-Tier Premium Sleeper',
        category: 'AC 3 Tier',
        coachFamily: 'LHB (Linke Hofmann Busch)',
        seatingCapacity: 72,
        maxSpeedKmh: 160,
        tareWeightTons: 45.6,
        lengthMeters: 23.54,
        widthMeters: 3.24,
        heightMeters: 4.025,
        bogieType: 'FIAT Bogie with Primary & Secondary Helical Springs',
        couplerType: 'AAR Tightlock Centre Buffer Coupler (CBC)',
        airConditioned: true,
        manufacturer: 'RCF Kapurthala / ICF Chennai',
        country: 'India',
        operator: 'Indian Railways',
        usage: 'Long-distance overnight express routes',
        description: 'Stainless steel coach with modular interiors and crashworthy crumple zones.',
        coverImage: 'https://images.unsplash.com/photo-1532103054090-a33923a78320?w=1200&auto=format&fit=crop&q=80',
        interiorFeatures: ['CCTV surveillance', 'Individual USB ports', 'Fire detection and suppression system'],
        technicalSpecs: {
          'Shell Material': 'Austenitic & Ferritic Stainless Steel',
          'Brake Type': 'Axle Mounted Pneumatic Disc Brake with WSP',
        },
        tags: ['LHB', '3AC', 'Sleeper'],
      });
    } else if (type === 'WAGONS') {
      setFormData({
        wagonCode: 'BOXNHL-M',
        name: 'High-Axle Open Bogie Wagon',
        category: 'Box Wagon',
        carryingCapacityTons: 70.8,
        tareWeightTons: 20.6,
        grossWeightTons: 91.4,
        maxSpeedKmh: 100,
        lengthMeters: 10.03,
        bogieType: 'CASNUB 22 HS Bogie',
        couplerType: 'High Tensile CBC',
        brakeSystem: 'Bogiemounted Brake System (BMBS)',
        dischargeType: 'Rotary Car Tippler Compatible',
        mainUsage: 'Heavy bulk coal and iron ore logistics',
        description: 'Stainless steel high-sided open freight car with 22.9 ton axle load limit.',
        coverImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?w=1200&auto=format&fit=crop&q=80',
        suitableCargo: ['Thermal Coal', 'Iron Ore', 'Limestone', 'Aggregates'],
        technicalSpecs: {
          'Body Material': 'IRS:M44 Micro-alloyed Stainless Steel',
        },
      });
    } else if (type === 'TRAINS') {
      setFormData({
        name: 'Amrit Bharat Express',
        category: 'Push-Pull Superfast Express',
        priorityLevel: 'High',
        speedRangeKmh: '130 km/h',
        introducedYear: 2023,
        motivePower: 'Twin WAP-5 Locomotives (Push-Pull Configuration)',
        typicalComposition: '22 Non-AC Coaches (12 Sleeper, 8 General Unreserved, 2 Guard Vans)',
        shortDescription: 'Push-pull passenger express engineered for affordable high-speed intercity migration transit.',
        fullOverview: 'Amrit Bharat Express features dual WAP-5 locomotives in push-pull setup for rapid acceleration.',
        coverImage: 'https://images.unsplash.com/photo-1588661546733-87bd5084992e?w=1200&auto=format&fit=crop&q=80',
        keyAmenities: ['Aerodynamic front nose cones', 'Semi-permanent couplers for jerk-free travel', 'Foldable snack tables'],
        famousRoutes: ['Darbhanga – Anand Vihar Terminal', 'Malda Town – Bengaluru'],
      });
    }

    setModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (item: any, type: AdminTab) => {
    setModalType(type);
    setEditingItem(item);
    setFormData({ ...item });
    setModalOpen(true);
  };

  // Submit Modal Form
  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingItem) {
        // UPDATE
        if (modalType === 'ENGINES') await api.updateEngine(editingItem.id, formData);
        else if (modalType === 'COACHES') await api.updateCoach(editingItem.id, formData);
        else if (modalType === 'WAGONS') await api.updateWagon(editingItem.id, formData);
        else if (modalType === 'TRAINS') await api.updateTrainType(editingItem.id, formData);

        showToast('Updated', 'Record updated successfully.', 'success');
      } else {
        // CREATE
        if (modalType === 'ENGINES') await api.createEngine(formData);
        else if (modalType === 'COACHES') await api.createCoach(formData);
        else if (modalType === 'WAGONS') await api.createWagon(formData);
        else if (modalType === 'TRAINS') await api.createTrainType(formData);

        showToast('Created', 'New railway record added to catalog.', 'success');
      }
      setModalOpen(false);
      reloadData();
    } catch (err: any) {
      showToast('Error', err.message || 'Operation failed.', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">RailPedia Administration</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Logged in as <strong className="text-amber-400">{user?.name}</strong> ({user?.email}) • Full CRUD Control
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetDb}
            className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Reset database to seed records"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Database</span>
          </button>

          <button
            onClick={() => openCreateModal(activeTab)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 flex items-center gap-1.5 transition-transform hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>Add New {activeTab === 'ENGINES' ? 'Locomotive' : activeTab === 'COACHES' ? 'Coach' : activeTab === 'WAGONS' ? 'Wagon' : 'Train'}</span>
          </button>

          <button
            onClick={() => {
              logout();
              navigate('/admin/login');
            }}
            className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 border border-slate-800"
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Total Locomotives</span>
          <p className="text-2xl font-black text-amber-400 mt-1">{engines.length}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Total Passenger Coaches</span>
          <p className="text-2xl font-black text-blue-400 mt-1">{coaches.length}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Total Freight Wagons</span>
          <p className="text-2xl font-black text-emerald-400 mt-1">{wagons.length}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <span className="text-xs text-slate-400">Audit Actions</span>
          <p className="text-2xl font-black text-purple-400 mt-1">{logs.length}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 text-xs overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('ENGINES')}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-t-xl font-bold transition-colors ${
            activeTab === 'ENGINES'
              ? 'bg-amber-400 text-slate-950'
              : 'text-slate-400 hover:text-white bg-slate-900/50'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Locomotives ({engines.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('COACHES')}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-t-xl font-bold transition-colors ${
            activeTab === 'COACHES'
              ? 'bg-blue-500 text-white'
              : 'text-slate-400 hover:text-white bg-slate-900/50'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Passenger Coaches ({coaches.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('WAGONS')}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-t-xl font-bold transition-colors ${
            activeTab === 'WAGONS'
              ? 'bg-emerald-500 text-slate-950'
              : 'text-slate-400 hover:text-white bg-slate-900/50'
          }`}
        >
          <Box className="w-4 h-4" />
          <span>Freight Wagons ({wagons.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('TRAINS')}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-t-xl font-bold transition-colors ${
            activeTab === 'TRAINS'
              ? 'bg-purple-600 text-white'
              : 'text-slate-400 hover:text-white bg-slate-900/50'
          }`}
        >
          <Train className="w-4 h-4" />
          <span>Train Types ({trains.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('LOGS')}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-t-xl font-bold transition-colors ${
            activeTab === 'LOGS'
              ? 'bg-slate-700 text-white'
              : 'text-slate-400 hover:text-white bg-slate-900/50'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Audit Logs ({logs.length})</span>
        </button>
      </div>

      {/* Main Tab Content Table */}
      <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
        {/* ENGINES TABLE */}
        {activeTab === 'ENGINES' && (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-950 text-slate-400 uppercase font-bold border-b border-slate-800">
                <tr>
                  <th className="p-4">Class Code</th>
                  <th className="p-4">Name & Category</th>
                  <th className="p-4">Horsepower</th>
                  <th className="p-4">Max Speed</th>
                  <th className="p-4">Wheel Config</th>
                  <th className="p-4">Origin / Maker</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {engines.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 font-mono font-bold text-amber-400 text-sm">
                      <div className="flex items-center gap-2.5">
                        <img src={e.coverImage} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-950 shrink-0" />
                        <span>{e.classCode}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-white block">{e.name}</span>
                      <span className="text-[10px] text-slate-400">{e.category}</span>
                    </td>
                    <td className="p-4 font-mono font-semibold text-slate-200">{e.horsepowerHP} HP</td>
                    <td className="p-4 font-mono text-blue-400">{e.maxSpeedKmh} km/h</td>
                    <td className="p-4 font-mono text-slate-300">{e.wheelArrangement}</td>
                    <td className="p-4 text-slate-300">{e.manufacturer.split('/')[0]} ({e.country})</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => openEditModal(e, 'ENGINES')}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                        title="Edit specifications"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(e.id, e.classCode)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-rose-400"
                        title="Delete entry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* COACHES TABLE */}
        {activeTab === 'COACHES' && (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-950 text-slate-400 uppercase font-bold border-b border-slate-800">
                <tr>
                  <th className="p-4">Coach Code</th>
                  <th className="p-4">Name & Family</th>
                  <th className="p-4">Capacity</th>
                  <th className="p-4">Speed</th>
                  <th className="p-4">Bogie</th>
                  <th className="p-4">AC</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {coaches.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 font-mono font-bold text-blue-400 text-sm">
                      <div className="flex items-center gap-2.5">
                        <img src={c.coverImage} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-950 shrink-0" />
                        <span>{c.coachCode}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-white block">{c.name}</span>
                      <span className="text-[10px] text-slate-400">{c.coachFamily}</span>
                    </td>
                    <td className="p-4 font-mono font-semibold text-amber-400">{c.seatingCapacity} berths</td>
                    <td className="p-4 font-mono text-blue-400">{c.maxSpeedKmh} km/h</td>
                    <td className="p-4 text-slate-300">{c.bogieType.split(' ')[0]}</td>
                    <td className="p-4 font-semibold text-cyan-400">{c.airConditioned ? 'AC' : 'Non-AC'}</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => openEditModal(c, 'COACHES')}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(c.id, c.coachCode)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-rose-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* WAGONS TABLE */}
        {activeTab === 'WAGONS' && (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-950 text-slate-400 uppercase font-bold border-b border-slate-800">
                <tr>
                  <th className="p-4">Wagon Code</th>
                  <th className="p-4">Name & Category</th>
                  <th className="p-4">Payload</th>
                  <th className="p-4">Tare Wt.</th>
                  <th className="p-4">Discharge</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {wagons.map((w) => (
                  <tr key={w.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 font-mono font-bold text-emerald-400 text-sm">
                      <div className="flex items-center gap-2.5">
                        <img src={w.coverImage} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-950 shrink-0" />
                        <span>{w.wagonCode}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-white block">{w.name}</span>
                      <span className="text-[10px] text-slate-400">{w.category}</span>
                    </td>
                    <td className="p-4 font-mono font-semibold text-emerald-400">{w.carryingCapacityTons} T</td>
                    <td className="p-4 font-mono text-amber-400">{w.tareWeightTons} T</td>
                    <td className="p-4 text-slate-300">{w.dischargeType}</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => openEditModal(w, 'WAGONS')}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(w.id, w.wagonCode)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-rose-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TRAINS TABLE */}
        {activeTab === 'TRAINS' && (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-950 text-slate-400 uppercase font-bold border-b border-slate-800">
                <tr>
                  <th className="p-4">Train Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Speed Bracket</th>
                  <th className="p-4">Motive Power</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {trains.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 font-bold text-white text-sm">
                      <div className="flex items-center gap-2.5">
                        <img src={t.coverImage} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-950 shrink-0" />
                        <span>{t.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-purple-300">{t.category}</td>
                    <td className="p-4 font-bold text-amber-400">{t.priorityLevel}</td>
                    <td className="p-4 font-mono text-slate-300">{t.speedRangeKmh}</td>
                    <td className="p-4 text-slate-400 max-w-xs truncate">{t.motivePower}</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => openEditModal(t, 'TRAINS')}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(t.id, t.name)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-rose-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* LOGS TABLE */}
        {activeTab === 'LOGS' && (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-950 text-slate-400 uppercase font-bold border-b border-slate-800">
                <tr>
                  <th className="p-4">Action</th>
                  <th className="p-4">Entity</th>
                  <th className="p-4">Target Item</th>
                  <th className="p-4">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono">
                {logs.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-800/50">
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded font-bold ${
                        l.action === 'CREATE' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                        l.action === 'UPDATE' ? 'bg-blue-950 text-blue-300 border border-blue-800' :
                        l.action === 'DELETE' ? 'bg-rose-950 text-rose-300 border border-rose-800' :
                        'bg-amber-950 text-amber-300 border border-amber-800'
                      }`}>
                        {l.action}
                      </span>
                    </td>
                    <td className="p-4 text-slate-300">{l.entityType}</td>
                    <td className="p-4 font-sans text-white">{l.entityName}</td>
                    <td className="p-4 text-slate-500">{new Date(l.timestamp).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* CREATE / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
              <h2 className="text-base font-bold text-white">
                {editingItem ? 'Edit Specification' : `Create New ${modalType}`}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="p-6 overflow-y-auto space-y-4 text-xs">
              {/* Common Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">
                    {modalType === 'ENGINES' ? 'Class Code' : modalType === 'COACHES' ? 'Coach Code' : modalType === 'WAGONS' ? 'Wagon Code' : 'Train Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.classCode || formData.coachCode || formData.wagonCode || formData.name || ''}
                    onChange={(e) => {
                      const v = e.target.value;
                      if (modalType === 'ENGINES') setFormData({ ...formData, classCode: v });
                      else if (modalType === 'COACHES') setFormData({ ...formData, coachCode: v });
                      else if (modalType === 'WAGONS') setFormData({ ...formData, wagonCode: v });
                      else setFormData({ ...formData, name: v });
                    }}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Full Name / Description Title</label>
                  <input
                    type="text"
                    required
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Cover Image URL */}
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Cover Image URL</label>
                <input
                  type="url"
                  required
                  value={formData.coverImage || ''}
                  onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>

              {/* Specific Engine fields */}
              {modalType === 'ENGINES' && (
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Horsepower (HP)</label>
                    <input
                      type="number"
                      value={formData.horsepowerHP || ''}
                      onChange={(e) => setFormData({ ...formData, horsepowerHP: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Max Speed (km/h)</label>
                    <input
                      type="number"
                      value={formData.maxSpeedKmh || ''}
                      onChange={(e) => setFormData({ ...formData, maxSpeedKmh: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Tractive Effort (kN)</label>
                    <input
                      type="number"
                      value={formData.tractiveEffortKN || ''}
                      onChange={(e) => setFormData({ ...formData, tractiveEffortKN: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white font-mono"
                    />
                  </div>
                </div>
              )}

              {/* Specific Coach fields */}
              {modalType === 'COACHES' && (
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Berths / Capacity</label>
                    <input
                      type="number"
                      value={formData.seatingCapacity || ''}
                      onChange={(e) => setFormData({ ...formData, seatingCapacity: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Max Speed (km/h)</label>
                    <input
                      type="number"
                      value={formData.maxSpeedKmh || ''}
                      onChange={(e) => setFormData({ ...formData, maxSpeedKmh: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1 font-semibold">Tare Wt (Tonnes)</label>
                    <input
                      type="number"
                      value={formData.tareWeightTons || ''}
                      onChange={(e) => setFormData({ ...formData, tareWeightTons: Number(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white font-mono"
                    />
                  </div>
                </div>
              )}

              {/* Short description */}
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Short Summary / Technical Description</label>
                <textarea
                  rows={3}
                  value={formData.shortDescription || formData.description || ''}
                  onChange={(e) => {
                    const v = e.target.value;
                    setFormData({ ...formData, shortDescription: v, description: v });
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Modal Buttons */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Specification</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
