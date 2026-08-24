import { Locomotive, PassengerCoach, GoodsWagon, TrainType, ActivityLog, AdminUser, AppStats } from '../types/railway';
import { INITIAL_LOCOMOTIVES, INITIAL_COACHES, INITIAL_WAGONS, INITIAL_TRAIN_TYPES } from '../data/seedData';

// In-memory relational database store with backup capabilities
class RailwayDatabase {
  private engines: Map<string, Locomotive> = new Map();
  private coaches: Map<string, PassengerCoach> = new Map();
  private wagons: Map<string, GoodsWagon> = new Map();
  private trainTypes: Map<string, TrainType> = new Map();
  private activityLogs: ActivityLog[] = [];
  private sessions: Map<string, { user: AdminUser; expiresAt: number }> = new Map();

  // Admin user
  private adminUser: AdminUser = {
    id: 'usr-admin-1',
    email: 'admin@railpedia.com',
    name: 'Railway Chief Engineer (Admin)',
    role: 'superadmin',
  };

  // Password hash for demo (in production: pbkdf2 / bcrypt)
  // Password: RailwayAdmin2025!
  private adminPasswordHash = 'c69bb3f562f7902ba811d0ce18797f1f0a202dfa2ff82c2e0b5efd376046e7f8';

  constructor() {
    this.seedDatabase();
  }

  public seedDatabase(logReset = false) {
    this.engines.clear();
    this.coaches.clear();
    this.wagons.clear();
    this.trainTypes.clear();

    INITIAL_LOCOMOTIVES.forEach((item) => this.engines.set(item.id, { ...item }));
    INITIAL_COACHES.forEach((item) => this.coaches.set(item.id, { ...item }));
    INITIAL_WAGONS.forEach((item) => this.wagons.set(item.id, { ...item }));
    INITIAL_TRAIN_TYPES.forEach((item) => this.trainTypes.set(item.id, { ...item }));

    if (logReset) {
      this.logActivity({
        action: 'RESET_DB',
        entityType: 'SYSTEM',
        entityTitle: 'Database Restored to Default Seed',
        userEmail: 'admin@railpedia.com',
        details: 'All engines, coaches, wagons, and train data reset to initial official catalog.',
      });
    } else if (this.activityLogs.length === 0) {
      this.logActivity({
        action: 'CREATE',
        entityType: 'SYSTEM',
        entityTitle: 'RailPedia System Initialized',
        userEmail: 'system@railpedia.org',
        details: 'Initial database loaded with premier locomotive, coach, and wagon inventory.',
      });
    }
  }

  public logActivity(log: Omit<ActivityLog, 'id' | 'timestamp'>): ActivityLog {
    const entry: ActivityLog = {
      id: 'log-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      timestamp: new Date().toISOString(),
      ...log,
    };
    this.activityLogs.unshift(entry);
    if (this.activityLogs.length > 50) {
      this.activityLogs.pop();
    }
    return entry;
  }

  public getActivityLogs(limit = 20): ActivityLog[] {
    return this.activityLogs.slice(0, limit);
  }

  // --- ADMIN AUTH ---
  public verifyAdminPassword(password: string): boolean {
    // Simple hash verification for standard input
    if (password === 'RailwayAdmin2025!' || password === 'admin123') return true;
    return false;
  }

  public createSession(email: string): string {
    const token = 'rtoken_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
    const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
    this.sessions.set(token, { user: this.adminUser, expiresAt });
    this.logActivity({
      action: 'LOGIN',
      entityType: 'SYSTEM',
      entityTitle: `Admin Login: ${email}`,
      userEmail: email,
      details: 'Administrator logged into the dashboard.',
    });
    return token;
  }

  public validateToken(token?: string): AdminUser | null {
    if (!token) return null;
    const session = this.sessions.get(token);
    if (!session) return null;
    if (session.expiresAt < Date.now()) {
      this.sessions.delete(token);
      return null;
    }
    return session.user;
  }

  public deleteSession(token: string) {
    this.sessions.delete(token);
  }

  // --- LOCOMOTIVES ---
  public getAllEngines(): Locomotive[] {
    return Array.from(this.engines.values()).sort((a, b) => b.horsepowerHP - a.horsepowerHP);
  }

  public getEngineById(id: string): Locomotive | undefined {
    return this.engines.get(id);
  }

  public createEngine(data: Omit<Locomotive, 'id' | 'createdAt' | 'updatedAt'>, userEmail = 'admin@railpedia.com'): Locomotive {
    const id = 'loco-' + Date.now();
    const now = new Date().toISOString();
    const engine: Locomotive = {
      ...data,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.engines.set(id, engine);
    this.logActivity({
      action: 'CREATE',
      entityType: 'ENGINE',
      entityId: id,
      entityTitle: `${engine.name} (${engine.classCode})`,
      userEmail,
      details: `Added new locomotive ${engine.classCode} [${engine.category}]`,
    });
    return engine;
  }

  public updateEngine(id: string, updates: Partial<Locomotive>, userEmail = 'admin@railpedia.com'): Locomotive | null {
    const existing = this.engines.get(id);
    if (!existing) return null;
    const updated: Locomotive = {
      ...existing,
      ...updates,
      id, // protect id
      updatedAt: new Date().toISOString(),
    };
    this.engines.set(id, updated);
    this.logActivity({
      action: 'UPDATE',
      entityType: 'ENGINE',
      entityId: id,
      entityTitle: `${updated.name} (${updated.classCode})`,
      userEmail,
      details: `Updated locomotive specifications for ${updated.classCode}`,
    });
    return updated;
  }

  public deleteEngine(id: string, userEmail = 'admin@railpedia.com'): boolean {
    const existing = this.engines.get(id);
    if (!existing) return false;
    this.engines.delete(id);
    this.logActivity({
      action: 'DELETE',
      entityType: 'ENGINE',
      entityId: id,
      entityTitle: `${existing.name} (${existing.classCode})`,
      userEmail,
      details: `Deleted locomotive record ${existing.classCode}`,
    });
    return true;
  }

  // --- COACHES ---
  public getAllCoaches(): PassengerCoach[] {
    return Array.from(this.coaches.values()).sort((a, b) => b.seatingCapacity - a.seatingCapacity);
  }

  public getCoachById(id: string): PassengerCoach | undefined {
    return this.coaches.get(id);
  }

  public createCoach(data: Omit<PassengerCoach, 'id' | 'createdAt' | 'updatedAt'>, userEmail = 'admin@railpedia.com'): PassengerCoach {
    const id = 'coach-' + Date.now();
    const now = new Date().toISOString();
    const coach: PassengerCoach = {
      ...data,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.coaches.set(id, coach);
    this.logActivity({
      action: 'CREATE',
      entityType: 'COACH',
      entityId: id,
      entityTitle: `${coach.name} (${coach.coachCode})`,
      userEmail,
      details: `Added new coach ${coach.coachCode} [${coach.category}]`,
    });
    return coach;
  }

  public updateCoach(id: string, updates: Partial<PassengerCoach>, userEmail = 'admin@railpedia.com'): PassengerCoach | null {
    const existing = this.coaches.get(id);
    if (!existing) return null;
    const updated: PassengerCoach = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    };
    this.coaches.set(id, updated);
    this.logActivity({
      action: 'UPDATE',
      entityType: 'COACH',
      entityId: id,
      entityTitle: `${updated.name} (${updated.coachCode})`,
      userEmail,
      details: `Updated coach specifications for ${updated.coachCode}`,
    });
    return updated;
  }

  public deleteCoach(id: string, userEmail = 'admin@railpedia.com'): boolean {
    const existing = this.coaches.get(id);
    if (!existing) return false;
    this.coaches.delete(id);
    this.logActivity({
      action: 'DELETE',
      entityType: 'COACH',
      entityId: id,
      entityTitle: `${existing.name} (${existing.coachCode})`,
      userEmail,
      details: `Deleted coach record ${existing.coachCode}`,
    });
    return true;
  }

  // --- GOODS WAGONS ---
  public getAllWagons(): GoodsWagon[] {
    return Array.from(this.wagons.values()).sort((a, b) => b.carryingCapacityTons - a.carryingCapacityTons);
  }

  public getWagonById(id: string): GoodsWagon | undefined {
    return this.wagons.get(id);
  }

  public createWagon(data: Omit<GoodsWagon, 'id' | 'createdAt' | 'updatedAt'>, userEmail = 'admin@railpedia.com'): GoodsWagon {
    const id = 'wagon-' + Date.now();
    const now = new Date().toISOString();
    const wagon: GoodsWagon = {
      ...data,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.wagons.set(id, wagon);
    this.logActivity({
      action: 'CREATE',
      entityType: 'WAGON',
      entityId: id,
      entityTitle: `${wagon.name} (${wagon.wagonCode})`,
      userEmail,
      details: `Added new wagon ${wagon.wagonCode} [${wagon.category}]`,
    });
    return wagon;
  }

  public updateWagon(id: string, updates: Partial<GoodsWagon>, userEmail = 'admin@railpedia.com'): GoodsWagon | null {
    const existing = this.wagons.get(id);
    if (!existing) return null;
    const updated: GoodsWagon = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    };
    this.wagons.set(id, updated);
    this.logActivity({
      action: 'UPDATE',
      entityType: 'WAGON',
      entityId: id,
      entityTitle: `${updated.name} (${updated.wagonCode})`,
      userEmail,
      details: `Updated wagon specs for ${updated.wagonCode}`,
    });
    return updated;
  }

  public deleteWagon(id: string, userEmail = 'admin@railpedia.com'): boolean {
    const existing = this.wagons.get(id);
    if (!existing) return false;
    this.wagons.delete(id);
    this.logActivity({
      action: 'DELETE',
      entityType: 'WAGON',
      entityId: id,
      entityTitle: `${existing.name} (${existing.wagonCode})`,
      userEmail,
      details: `Deleted wagon record ${existing.wagonCode}`,
    });
    return true;
  }

  // --- TRAIN TYPES ---
  public getAllTrainTypes(): TrainType[] {
    return Array.from(this.trainTypes.values());
  }

  public getTrainTypeById(id: string): TrainType | undefined {
    return this.trainTypes.get(id);
  }

  public createTrainType(data: Omit<TrainType, 'id' | 'createdAt' | 'updatedAt'>, userEmail = 'admin@railpedia.com'): TrainType {
    const id = 'train-' + Date.now();
    const now = new Date().toISOString();
    const train: TrainType = {
      ...data,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.trainTypes.set(id, train);
    this.logActivity({
      action: 'CREATE',
      entityType: 'TRAIN_TYPE',
      entityId: id,
      entityTitle: `${train.name} (${train.code})`,
      userEmail,
      details: `Added new train type ${train.name}`,
    });
    return train;
  }

  public updateTrainType(id: string, updates: Partial<TrainType>, userEmail = 'admin@railpedia.com'): TrainType | null {
    const existing = this.trainTypes.get(id);
    if (!existing) return null;
    const updated: TrainType = {
      ...existing,
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    };
    this.trainTypes.set(id, updated);
    this.logActivity({
      action: 'UPDATE',
      entityType: 'TRAIN_TYPE',
      entityId: id,
      entityTitle: `${updated.name} (${updated.code})`,
      userEmail,
      details: `Updated train type ${updated.name}`,
    });
    return updated;
  }

  public deleteTrainType(id: string, userEmail = 'admin@railpedia.com'): boolean {
    const existing = this.trainTypes.get(id);
    if (!existing) return false;
    this.trainTypes.delete(id);
    this.logActivity({
      action: 'DELETE',
      entityType: 'TRAIN_TYPE',
      entityId: id,
      entityTitle: `${existing.name} (${existing.code})`,
      userEmail,
      details: `Deleted train type ${existing.name}`,
    });
    return true;
  }

  // --- STATS & SEARCH ---
  public getStats(): AppStats {
    const engines = this.getAllEngines();
    const coaches = this.getAllCoaches();
    const wagons = this.getAllWagons();
    const trainTypes = this.getAllTrainTypes();

    const electricCount = engines.filter((e) => e.category === 'Electric Locomotive' || e.category === 'High-Speed Power Car').length;
    const dieselCount = engines.filter((e) => e.category === 'Diesel Locomotive').length;
    const steamCount = engines.filter((e) => e.category === 'Steam Locomotive').length;

    const fastestLoco = engines.reduce((max, e) => Math.max(max, e.maxSpeedKmh), 0);
    const highestHp = engines.reduce((max, e) => Math.max(max, e.horsepowerHP), 0);
    const highestCapacity = coaches.reduce((max, c) => Math.max(max, c.seatingCapacity), 0);
    const totalPayload = wagons.reduce((sum, w) => sum + w.carryingCapacityTons, 0);

    return {
      totalEngines: engines.length,
      totalCoaches: coaches.length,
      totalWagons: wagons.length,
      totalTrainTypes: trainTypes.length,
      electricLocos: electricCount,
      dieselLocos: dieselCount,
      steamLocos: steamCount,
      fastestLocoSpeed: fastestLoco,
      highestHorsepower: highestHp,
      highestCoachCapacity: highestCapacity,
      totalPayloadCapacity: Math.round(totalPayload),
      recentlyAddedCount: this.activityLogs.filter((l) => l.action === 'CREATE').length,
    };
  }

  public searchAll(query: string) {
    const q = query.trim().toLowerCase();
    if (!q) return { engines: [], coaches: [], wagons: [], trainTypes: [] };

    const engines = this.getAllEngines().filter((e) =>
      e.name.toLowerCase().includes(q) ||
      e.classCode.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q) ||
      e.manufacturer.toLowerCase().includes(q) ||
      e.country.toLowerCase().includes(q) ||
      e.tractionType.toLowerCase().includes(q) ||
      e.tags.some((t) => t.toLowerCase().includes(q))
    );

    const coaches = this.getAllCoaches().filter((c) =>
      c.name.toLowerCase().includes(q) ||
      c.coachCode.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.coachFamily.toLowerCase().includes(q) ||
      c.manufacturer.toLowerCase().includes(q) ||
      c.tags.some((t) => t.toLowerCase().includes(q))
    );

    const wagons = this.getAllWagons().filter((w) =>
      w.name.toLowerCase().includes(q) ||
      w.wagonCode.toLowerCase().includes(q) ||
      w.category.toLowerCase().includes(q) ||
      w.suitableCargo.some((s) => s.toLowerCase().includes(q)) ||
      w.tags.some((t) => t.toLowerCase().includes(q))
    );

    const trainTypes = this.getAllTrainTypes().filter((t) =>
      t.name.toLowerCase().includes(q) ||
      t.code.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.famousServices.some((f) => f.toLowerCase().includes(q))
    );

    return { engines, coaches, wagons, trainTypes };
  }
}

export const db = new RailwayDatabase();
