// server.js - Main Express server
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const axios = require('axios');
const { initializeDatabase } = require('./database');

// Import routes
const authRoutes = require('./routes/auth');
const knowledgeRoutes = require('./routes/knowledge');

// AI Service URL (Python FastAPI backend)
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8001';

const app = express();
const PORT = process.env.PORT || 3000;

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(uploadsDir));

// Root route
app.get('/', (req, res) => {
  res.json({
    service: 'LegitAI Node.js Backend',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      health: '/health',
      auth: {
        signup: 'POST /api/auth/signup',
        login: 'POST /api/auth/login',
        adminApprove: 'POST /api/auth/admin/approve'
      },
      knowledge: {
        add: 'POST /api/knowledge/add',
        list: 'GET /api/knowledge/list'
      }
    },
    documentation: 'See README.md for API documentation'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'legitai-backend' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/knowledge', knowledgeRoutes);

// Proxy routes to Python AI Service
app.post('/api/legal/query', async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/api/legal/query`, req.body);
    res.json(response.data);
  } catch (error) {
    console.error('AI Service Error:', error.message);
    res.status(error.response?.status || 500).json({
      error: error.response?.data?.detail || 'AI service unavailable'
    });
  }
});

app.post('/api/legal/add-fact', async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/api/legal/add-fact`, req.body);
    res.json(response.data);
  } catch (error) {
    console.error('AI Service Error:', error.message);
    res.status(error.response?.status || 500).json({
      error: error.response?.data?.detail || 'AI service unavailable'
    });
  }
});

app.get('/api/legal/search', async (req, res) => {
  try {
    const response = await axios.get(`${AI_SERVICE_URL}/api/legal/search`, {
      params: req.query
    });
    res.json(response.data);
  } catch (error) {
    console.error('AI Service Error:', error.message);
    res.status(error.response?.status || 500).json({
      error: error.response?.data?.detail || 'AI service unavailable'
    });
  }
});

app.get('/api/legal/analytics', async (req, res) => {
  try {
    const response = await axios.get(`${AI_SERVICE_URL}/api/legal/analytics`);
    res.json(response.data);
  } catch (error) {
    console.error('AI Service Error:', error.message);
    res.status(error.response?.status || 500).json({
      error: error.response?.data?.detail || 'AI service unavailable'
    });
  }
});

app.get('/api/legal/stats', async (req, res) => {
  try {
    const response = await axios.get(`${AI_SERVICE_URL}/api/legal/stats`);
    res.json(response.data);
  } catch (error) {
    console.error('AI Service Error:', error.message);
    res.status(error.response?.status || 500).json({
      error: error.response?.data?.detail || 'AI service unavailable'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
async function startServer() {
  try {
    // Initialize database
    await initializeDatabase();
    
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

module.exports = app;

