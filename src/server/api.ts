import { Router, Request, Response, NextFunction } from 'express';
import { db } from './db';

export const apiRouter = Router();

// Middleware to extract auth token
const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : undefined;
  const user = db.validateToken(token);

  if (!user) {
    res.status(401).json({ error: 'Unauthorized. Admin credentials required.' });
    return;
  }

  (req as any).user = user;
  next();
};

// --- AUTH ROUTES ---
apiRouter.post('/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required.' });
    return;
  }

  if (db.verifyAdminPassword(password)) {
    const token = db.createSession(email);
    res.json({
      success: true,
      token,
      user: {
        id: 'usr-admin-1',
        email,
        name: 'Railway Chief Engineer (Admin)',
        role: 'superadmin',
      },
    });
  } else {
    res.status(401).json({ error: 'Invalid email or password. Use demo password: RailwayAdmin2025!' });
  }
});

apiRouter.post('/auth/logout', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : undefined;
  if (token) {
    db.deleteSession(token);
  }
  res.json({ success: true, message: 'Logged out successfully.' });
});

apiRouter.get('/auth/me', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : undefined;
  const user = db.validateToken(token);
  if (!user) {
    res.status(401).json({ user: null });
    return;
  }
  res.json({ user });
});

// --- STATS & SEARCH ---
apiRouter.get('/stats', (_req: Request, res: Response) => {
  const stats = db.getStats();
  res.json(stats);
});

apiRouter.get('/search', (req: Request, res: Response) => {
  const query = (req.query.q as string) || '';
  const results = db.searchAll(query);
  res.json(results);
});

apiRouter.get('/activity-logs', (_req: Request, res: Response) => {
  const logs = db.getActivityLogs(30);
  res.json(logs);
});

// --- LOCOMOTIVES / ENGINES ---
apiRouter.get('/engines', (req: Request, res: Response) => {
  let engines = db.getAllEngines();
  const { category, search, manufacturer, tractionType, minSpeed, maxSpeed, sortBy, sortOrder } = req.query;

  if (category && category !== 'All') {
    engines = engines.filter((e) => e.category === category);
  }
  if (manufacturer && manufacturer !== 'All') {
    engines = engines.filter((e) => e.manufacturer.toLowerCase().includes((manufacturer as string).toLowerCase()));
  }
  if (tractionType && tractionType !== 'All') {
    engines = engines.filter((e) => e.tractionType === tractionType);
  }
  if (minSpeed) {
    engines = engines.filter((e) => e.maxSpeedKmh >= Number(minSpeed));
  }
  if (maxSpeed) {
    engines = engines.filter((e) => e.maxSpeedKmh <= Number(maxSpeed));
  }
  if (search) {
    const q = (search as string).toLowerCase();
    engines = engines.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.classCode.toLowerCase().includes(q) ||
        e.country.toLowerCase().includes(q) ||
        e.manufacturer.toLowerCase().includes(q) ||
        e.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  // Sorting
  if (sortBy) {
    engines.sort((a: any, b: any) => {
      const order = sortOrder === 'asc' ? 1 : -1;
      if (typeof a[sortBy as string] === 'number') {
        return (a[sortBy as string] - b[sortBy as string]) * order;
      }
      return String(a[sortBy as string]).localeCompare(String(b[sortBy as string])) * order;
    });
  }

  res.json({
    total: engines.length,
    data: engines,
  });
});

apiRouter.get('/engines/:id', (req: Request, res: Response) => {
  const engine = db.getEngineById(req.params.id);
  if (!engine) {
    res.status(404).json({ error: 'Locomotive not found' });
    return;
  }
  res.json(engine);
});

apiRouter.post('/engines', requireAuth, (req: Request, res: Response) => {
  const body = req.body;
  if (!body.name || !body.classCode || !body.category) {
    res.status(400).json({ error: 'Name, Class Code, and Category are required.' });
    return;
  }
  const user = (req as any).user;
  const newEngine = db.createEngine(body, user.email);
  res.status(201).json(newEngine);
});

apiRouter.put('/engines/:id', requireAuth, (req: Request, res: Response) => {
  const user = (req as any).user;
  const updated = db.updateEngine(req.params.id, req.body, user.email);
  if (!updated) {
    res.status(404).json({ error: 'Locomotive not found.' });
    return;
  }
  res.json(updated);
});

apiRouter.delete('/engines/:id', requireAuth, (req: Request, res: Response) => {
  const user = (req as any).user;
  const success = db.deleteEngine(req.params.id, user.email);
  if (!success) {
    res.status(404).json({ error: 'Locomotive not found.' });
    return;
  }
  res.json({ success: true, message: 'Locomotive deleted successfully.' });
});

// --- COACHES ---
apiRouter.get('/coaches', (req: Request, res: Response) => {
  let coaches = db.getAllCoaches();
  const { category, family, search, sortBy, sortOrder } = req.query;

  if (category && category !== 'All') {
    coaches = coaches.filter((c) => c.category === category);
  }
  if (family && family !== 'All') {
    coaches = coaches.filter((c) => c.coachFamily === family);
  }
  if (search) {
    const q = (search as string).toLowerCase();
    coaches = coaches.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.coachCode.toLowerCase().includes(q) ||
        c.manufacturer.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (sortBy) {
    coaches.sort((a: any, b: any) => {
      const order = sortOrder === 'asc' ? 1 : -1;
      if (typeof a[sortBy as string] === 'number') {
        return (a[sortBy as string] - b[sortBy as string]) * order;
      }
      return String(a[sortBy as string]).localeCompare(String(b[sortBy as string])) * order;
    });
  }

  res.json({
    total: coaches.length,
    data: coaches,
  });
});

apiRouter.get('/coaches/:id', (req: Request, res: Response) => {
  const coach = db.getCoachById(req.params.id);
  if (!coach) {
    res.status(404).json({ error: 'Coach not found' });
    return;
  }
  res.json(coach);
});

apiRouter.post('/coaches', requireAuth, (req: Request, res: Response) => {
  const body = req.body;
  if (!body.name || !body.coachCode || !body.category) {
    res.status(400).json({ error: 'Name, Coach Code, and Category are required.' });
    return;
  }
  const user = (req as any).user;
  const newCoach = db.createCoach(body, user.email);
  res.status(201).json(newCoach);
});

apiRouter.put('/coaches/:id', requireAuth, (req: Request, res: Response) => {
  const user = (req as any).user;
  const updated = db.updateCoach(req.params.id, req.body, user.email);
  if (!updated) {
    res.status(404).json({ error: 'Coach not found.' });
    return;
  }
  res.json(updated);
});

apiRouter.delete('/coaches/:id', requireAuth, (req: Request, res: Response) => {
  const user = (req as any).user;
  const success = db.deleteCoach(req.params.id, user.email);
  if (!success) {
    res.status(404).json({ error: 'Coach not found.' });
    return;
  }
  res.json({ success: true, message: 'Coach deleted successfully.' });
});

// --- GOODS WAGONS ---
apiRouter.get('/wagons', (req: Request, res: Response) => {
  let wagons = db.getAllWagons();
  const { category, search, sortBy, sortOrder } = req.query;

  if (category && category !== 'All') {
    wagons = wagons.filter((w) => w.category === category);
  }
  if (search) {
    const q = (search as string).toLowerCase();
    wagons = wagons.filter(
      (w) =>
        w.name.toLowerCase().includes(q) ||
        w.wagonCode.toLowerCase().includes(q) ||
        w.mainUsage.toLowerCase().includes(q) ||
        w.suitableCargo.some((c) => c.toLowerCase().includes(q))
    );
  }

  if (sortBy) {
    wagons.sort((a: any, b: any) => {
      const order = sortOrder === 'asc' ? 1 : -1;
      if (typeof a[sortBy as string] === 'number') {
        return (a[sortBy as string] - b[sortBy as string]) * order;
      }
      return String(a[sortBy as string]).localeCompare(String(b[sortBy as string])) * order;
    });
  }

  res.json({
    total: wagons.length,
    data: wagons,
  });
});

apiRouter.get('/wagons/:id', (req: Request, res: Response) => {
  const wagon = db.getWagonById(req.params.id);
  if (!wagon) {
    res.status(404).json({ error: 'Wagon not found' });
    return;
  }
  res.json(wagon);
});

apiRouter.post('/wagons', requireAuth, (req: Request, res: Response) => {
  const body = req.body;
  if (!body.name || !body.wagonCode || !body.category) {
    res.status(400).json({ error: 'Name, Wagon Code, and Category are required.' });
    return;
  }
  const user = (req as any).user;
  const newWagon = db.createWagon(body, user.email);
  res.status(201).json(newWagon);
});

apiRouter.put('/wagons/:id', requireAuth, (req: Request, res: Response) => {
  const user = (req as any).user;
  const updated = db.updateWagon(req.params.id, req.body, user.email);
  if (!updated) {
    res.status(404).json({ error: 'Wagon not found.' });
    return;
  }
  res.json(updated);
});

apiRouter.delete('/wagons/:id', requireAuth, (req: Request, res: Response) => {
  const user = (req as any).user;
  const success = db.deleteWagon(req.params.id, user.email);
  if (!success) {
    res.status(404).json({ error: 'Wagon not found.' });
    return;
  }
  res.json({ success: true, message: 'Wagon deleted successfully.' });
});

// --- TRAIN TYPES ---
apiRouter.get('/train-types', (_req: Request, res: Response) => {
  const trains = db.getAllTrainTypes();
  res.json({ total: trains.length, data: trains });
});

apiRouter.get('/train-types/:id', (req: Request, res: Response) => {
  const train = db.getTrainTypeById(req.params.id);
  if (!train) {
    res.status(404).json({ error: 'Train type not found' });
    return;
  }
  res.json(train);
});

apiRouter.post('/train-types', requireAuth, (req: Request, res: Response) => {
  const body = req.body;
  if (!body.name || !body.code || !body.category) {
    res.status(400).json({ error: 'Name, Code, and Category are required.' });
    return;
  }
  const user = (req as any).user;
  const newTrain = db.createTrainType(body, user.email);
  res.status(201).json(newTrain);
});

apiRouter.put('/train-types/:id', requireAuth, (req: Request, res: Response) => {
  const user = (req as any).user;
  const updated = db.updateTrainType(req.params.id, req.body, user.email);
  if (!updated) {
    res.status(404).json({ error: 'Train type not found.' });
    return;
  }
  res.json(updated);
});

apiRouter.delete('/train-types/:id', requireAuth, (req: Request, res: Response) => {
  const user = (req as any).user;
  const success = db.deleteTrainType(req.params.id, user.email);
  if (!success) {
    res.status(404).json({ error: 'Train type not found.' });
    return;
  }
  res.json({ success: true, message: 'Train type deleted successfully.' });
});

// --- ADMIN MAINTENANCE ---
apiRouter.post('/admin/reset-db', requireAuth, (_req: Request, res: Response) => {
  db.seedDatabase(true);
  res.json({ success: true, message: 'Database reset to default seeds.' });
});
