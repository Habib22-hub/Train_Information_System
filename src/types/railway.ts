export type TractionType = 
  | 'AC-AC Transmission'
  | 'AC-DC Transmission'
  | 'DC-DC Transmission'
  | 'Diesel-Hydraulic'
  | 'Diesel-Mechanical'
  | 'Steam / Direct Drive'
  | 'Multi-system Electric'
  | 'Battery Electric / Hybrid';

export type EngineCategory = 
  | 'Electric Locomotive'
  | 'Diesel Locomotive'
  | 'Steam Locomotive'
  | 'Dual-mode Locomotive'
  | 'High-Speed Power Car'
  | 'Battery-Electric Shunter';

export interface Locomotive {
  id: string;
  name: string;
  classCode: string; // e.g., WAP-7, WAG-9, Class 66, GE ES44AC, Big Boy 4014, Series 0 Shinkansen
  category: EngineCategory;
  manufacturer: string;
  country: string;
  operator: string; // e.g., Indian Railways, BNSF, Deutsche Bahn, JR East, Union Pacific
  powerKW: number;
  horsepowerHP: number;
  maxSpeedKmh: number;
  fuelType: string; // e.g. 25 kV 50 Hz AC Overhead, Diesel, Coal / Firetube, 15 kV 16.7 Hz AC
  tractionType: TractionType;
  wheelArrangement: string; // e.g., Co-Co, Bo-Bo, 4-8-8-4, Bo-Bo-Bo
  gauge: string; // e.g., 1,676 mm (Broad Gauge), 1,435 mm (Standard Gauge)
  productionYear: string; // e.g., 2000 - Present
  servicePeriod: string;
  weightTons: number;
  tractiveEffortKN: number;
  shortDescription: string;
  fullOverview: string;
  keyFeatures: string[];
  technicalSpecs: Record<string, string>;
  images: string[];
  coverImage: string;
  tags: string[];
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CoachCategory =
  | 'AC 1st Class'
  | 'AC 2 Tier'
  | 'AC 3 Tier'
  | 'AC 3 Tier Economy'
  | 'Executive Chair Car'
  | 'AC Chair Car'
  | 'Sleeper Coach'
  | 'General / Unreserved'
  | 'Pantry Car'
  | 'Generator / Power Car'
  | 'Luggage / Brake Van'
  | 'Inspection / Special Coach'
  | 'High-Speed Trainset Coach';

export type CoachFamily =
  | 'LHB (Linke Hofmann Busch)'
  | 'ICF (Integral Coach Factory)'
  | 'Train 18 / Vande Bharat'
  | 'Amfleet / Viewliner'
  | 'Eurofima / UIC-Z'
  | 'Shinkansen Bullet Train'
  | 'Talgo Articulated';

export interface PassengerCoach {
  id: string;
  name: string;
  coachCode: string; // e.g., LWACCN, WGSCN, LWACCW, WCB, EC, GS, CC, LRA
  category: CoachCategory;
  coachFamily: CoachFamily;
  manufacturer: string;
  country: string;
  operator: string;
  seatingCapacity: number;
  berthCapacity?: number;
  lengthMeters: number;
  widthMeters: number;
  heightMeters: number;
  maxSpeedKmh: number;
  tareWeightTons: number;
  usage: string;
  airConditioned: boolean;
  couplerType: string; // e.g., CBC (Tightlock), Screw Coupler, Scharfenberg
  bogieType: string; // e.g., FIAT-SIG Bogie, ICF All-Coil, Shinkansen Bolsterless
  interiorFeatures: string[];
  keyFeatures: string[];
  technicalSpecs: Record<string, string>;
  description: string;
  images: string[];
  coverImage: string;
  tags: string[];
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type WagonCategory =
  | 'Box Wagon'
  | 'Open / Hopper Wagon'
  | 'Tank Wagon'
  | 'Flat / Container Wagon'
  | 'Covered Wagon'
  | 'Special / Heavy-Haul'
  | 'Automobile Carrier';

export interface GoodsWagon {
  id: string;
  name: string;
  wagonCode: string; // e.g., BOXNHL, BTPN, BLCA, BOBRN, BRNA, BCNA
  category: WagonCategory;
  carryingCapacityTons: number; // Payload
  tareWeightTons: number;
  grossWeightTons: number;
  lengthMeters: number;
  maxSpeedKmh: number;
  mainUsage: string;
  suitableCargo: string[];
  dischargeType: string; // e.g., Rotary tippler, Bottom discharge, Top loading, Side door
  bogieType: string; // e.g., CASNUB 22 HS, Barber S-2, Y25
  couplerType: string;
  brakeSystem: string; // e.g., Twin Pipe Air Brake, ECP Brake
  technicalSpecs: Record<string, string>;
  features: string[];
  description: string;
  images: string[];
  coverImage: string;
  tags: string[];
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TrainType {
  id: string;
  name: string;
  code: string;
  category: string; // Semi-High Speed, Premium Intercity, Express, Regional EMU, Heavy Freight
  shortDescription: string;
  fullDescription: string;
  speedRangeKmh: string;
  typicalComposition: string;
  priorityLevel: 'Ultra High' | 'High' | 'Medium' | 'Standard';
  keyFeatures: string[];
  famousServices: string[];
  iconName: string;
  coverImage: string;
  gallery: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ActivityLog {
  id: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'RESET_DB';
  entityType: 'ENGINE' | 'COACH' | 'WAGON' | 'TRAIN_TYPE' | 'SYSTEM';
  entityId?: string;
  entityTitle: string;
  userEmail: string;
  timestamp: string;
  details?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'superadmin' | 'editor';
}

export interface AppStats {
  totalEngines: number;
  totalCoaches: number;
  totalWagons: number;
  totalTrainTypes: number;
  electricLocos: number;
  dieselLocos: number;
  steamLocos: number;
  fastestLocoSpeed: number;
  highestHorsepower: number;
  highestCoachCapacity: number;
  totalPayloadCapacity: number;
  recentlyAddedCount: number;
}
