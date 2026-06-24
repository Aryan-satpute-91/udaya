require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const morgan  = require('morgan');

const connectDB      = require('./config/db');
const errorHandler   = require('./middleware/errorHandler');

// ── Route imports ─────────────────────────────────────────
const newsRoutes    = require('./routes/news');
const galleryRoutes = require('./routes/gallery');
const contactRoutes = require('./routes/contact');
const statsRoutes   = require('./routes/stats');

// ── Connect to MongoDB Atlas ──────────────────────────────
connectDB();

const app = express();

// ── Global Middleware ─────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'x-admin-key'],
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// ── Health check ─────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '🌾 सूर्योदय ग्राम API is running',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV,
  });
});

// ── Mount Routes ─────────────────────────────────────────
app.use('/api/news',    newsRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/stats',   statsRoutes);

// ── 404 handler ──────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// ── Global Error Handler ─────────────────────────────────
app.use(errorHandler);

// ── Start Server ─────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API base: http://localhost:${PORT}/api`);
  console.log(`🌍 Accepting requests from: ${process.env.FRONTEND_URL}`);
  console.log(`🔧 Mode: ${process.env.NODE_ENV}\n`);
});
