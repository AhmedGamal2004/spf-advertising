const express = require('express');
const fs = require('fs');
const os = require('os');
const path = require('path');
const multer = require('multer');
const { ensureDb, buildInitialData } = require('./data/seed');

const app = express();
const PORT = process.env.PORT || 3000;
const IS_VERCEL = Boolean(process.env.VERCEL || process.env.VERCEL_ENV || process.env.AWS_LAMBDA_FUNCTION_NAME);

const PUBLIC_DIR = path.join(__dirname, 'public');
const DB_PATH = IS_VERCEL
  ? path.join(os.tmpdir(), 'spf-db.json')
  : path.join(__dirname, 'data', 'db.json');
const UPLOAD_DIR = IS_VERCEL
  ? path.join(os.tmpdir(), 'spf-uploads')
  : path.join(__dirname, 'public', 'uploads');

let memoryDb = null;

function initStorage() {
  try {
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }
    ensureDb(DB_PATH);
  } catch (err) {
    console.warn('Filesystem init fallback to memory:', err.message);
    if (!memoryDb) memoryDb = buildInitialData();
  }
}

initStorage();

const storage = IS_VERCEL
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
      filename: (_req, file, cb) => {
        const ext = path.extname(file.originalname || '.jpg').toLowerCase() || '.jpg';
        cb(null, `spf_${Date.now()}_${Math.random().toString(36).slice(2, 7)}${ext}`);
      },
    });

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
});

app.use(express.json({ limit: '10mb' }));
app.use(express.static(PUBLIC_DIR));
if (!IS_VERCEL) {
  app.use('/uploads', express.static(UPLOAD_DIR));
}

function readDb() {
  if (memoryDb) return memoryDb;
  try {
    ensureDb(DB_PATH);
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch {
    if (!memoryDb) memoryDb = buildInitialData();
    return memoryDb;
  }
}

function writeDb(data) {
  memoryDb = data;
  try {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not persist to disk, kept in memory:', err.message);
  }
}

// Bootstrap all public site data
app.get('/api/bootstrap', (_req, res) => {
  const db = readDb();
  res.json({
    site: db.site,
    services: db.services,
    clients: db.clients,
    projects: db.projects,
    inquiryCount: (db.inquiries || []).length,
  });
});

// List extracted portfolio & uploaded media assets for CMS picker
app.get('/api/media', (_req, res) => {
  const portfolioDir = path.join(PUBLIC_DIR, 'assets', 'portfolio');
  const portfolioFiles = fs.existsSync(portfolioDir)
    ? fs
        .readdirSync(portfolioDir)
        .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
        .map((f) => `/assets/portfolio/${f}`)
    : [];
  const uploadedFiles = !IS_VERCEL && fs.existsSync(UPLOAD_DIR)
    ? fs
        .readdirSync(UPLOAD_DIR)
        .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
        .map((f) => `/uploads/${f}`)
    : [];
  res.json({ uploaded: uploadedFiles, library: portfolioFiles });
});

// Upload image endpoint
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image uploaded' });
  if (IS_VERCEL && req.file.buffer) {
    const mime = req.file.mimetype || 'image/jpeg';
    const b64 = req.file.buffer.toString('base64');
    return res.json({ url: `data:${mime};base64,${b64}` });
  }
  res.json({ url: `/uploads/${req.file.filename}` });
});

// Update site settings dynamically (Hero, About, Stats, Contact)
app.put('/api/site', (req, res) => {
  const db = readDb();
  const payload = req.body || {};
  if (payload.hero) db.site.hero = { ...db.site.hero, ...payload.hero };
  if (payload.about) db.site.about = { ...db.site.about, ...payload.about };
  if (payload.contact) db.site.contact = { ...db.site.contact, ...payload.contact };
  if (Array.isArray(payload.stats)) db.site.stats = payload.stats;
  writeDb(db);
  res.json(db.site);
});

// Projects CRUD
app.post('/api/projects', (req, res) => {
  const db = readDb();
  const p = req.body || {};
  if (!p.titleAr && !p.titleEn) {
    return res.status(400).json({ error: 'Project title is required' });
  }
  const newProject = {
    id: `proj-${Date.now()}`,
    titleAr: p.titleAr || p.titleEn,
    titleEn: p.titleEn || p.titleAr,
    client: p.client || 'SPF Client',
    brandKey: p.brandKey || p.client || 'SPF',
    category: p.category || 'campaigns',
    featured: Boolean(p.featured),
    image: p.image || '/assets/portfolio/p2_p4_53.jpg',
    specsAr: p.specsAr || '',
    specsEn: p.specsEn || '',
    year: p.year || String(new Date().getFullYear()),
  };
  db.projects.unshift(newProject);
  writeDb(db);
  res.status(201).json(newProject);
});

app.put('/api/projects/:id', (req, res) => {
  const db = readDb();
  const idx = db.projects.findIndex((x) => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Project not found' });
  db.projects[idx] = { ...db.projects[idx], ...req.body, id: req.params.id };
  writeDb(db);
  res.json(db.projects[idx]);
});

app.delete('/api/projects/:id', (req, res) => {
  const db = readDb();
  const before = db.projects.length;
  db.projects = db.projects.filter((x) => x.id !== req.params.id);
  if (db.projects.length === before) return res.status(404).json({ error: 'Project not found' });
  writeDb(db);
  res.json({ ok: true });
});

// Services CRUD
app.post('/api/services', (req, res) => {
  const db = readDb();
  const s = req.body || {};
  if (!s.nameAr && !s.nameEn) return res.status(400).json({ error: 'Service name required' });
  const slug = (s.nameEn || `service-${Date.now()}`).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const newService = {
    id: s.id || `${slug}-${Date.now().toString().slice(-4)}`,
    icon: s.icon || 'campaigns',
    nameAr: s.nameAr || s.nameEn,
    nameEn: s.nameEn || s.nameAr,
    descAr: s.descAr || '',
    descEn: s.descEn || '',
  };
  db.services.push(newService);
  writeDb(db);
  res.status(201).json(newService);
});

app.put('/api/services/:id', (req, res) => {
  const db = readDb();
  const idx = db.services.findIndex((x) => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Service not found' });
  db.services[idx] = { ...db.services[idx], ...req.body, id: req.params.id };
  writeDb(db);
  res.json(db.services[idx]);
});

app.delete('/api/services/:id', (req, res) => {
  const db = readDb();
  db.services = db.services.filter((x) => x.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

// Inquiries / Quote Requests
app.get('/api/inquiries', (_req, res) => {
  const db = readDb();
  res.json(db.inquiries || []);
});

app.post('/api/inquiries', (req, res) => {
  const db = readDb();
  const body = req.body || {};
  if (!body.name || (!body.phone && !body.email)) {
    return res.status(400).json({ error: 'Name and phone or email are required' });
  }
  const ticket = {
    id: `INQ-${new Date().getFullYear()}-${String((db.inquiries?.length || 0) + 1).padStart(2, '0')}`,
    name: body.name,
    company: body.company || '',
    email: body.email || '',
    phone: body.phone || '',
    service: body.service || 'Integrated Campaigns',
    quantity: body.quantity || '',
    notes: body.notes || '',
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  db.inquiries = [ticket, ...(db.inquiries || [])];
  writeDb(db);
  res.status(201).json(ticket);
});

app.patch('/api/inquiries/:id', (req, res) => {
  const db = readDb();
  const item = (db.inquiries || []).find((x) => x.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Inquiry not found' });
  if (req.body.status) item.status = req.body.status;
  writeDb(db);
  res.json(item);
});

app.delete('/api/inquiries/:id', (req, res) => {
  const db = readDb();
  db.inquiries = (db.inquiries || []).filter((x) => x.id !== req.params.id);
  writeDb(db);
  res.json({ ok: true });
});

// Reset demo data endpoint (convenient for demos)
app.post('/api/reset-demo', (_req, res) => {
  const fresh = buildInitialData();
  writeDb(fresh);
  res.json({ ok: true });
});

// Fallback to index.html for root
app.get('/', (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

if (!IS_VERCEL && require.main === module) {
  app.listen(PORT, () => {
    console.log(`SPF Advertising Dynamic Demo running at http://localhost:${PORT}`);
  });
}

module.exports = app;
