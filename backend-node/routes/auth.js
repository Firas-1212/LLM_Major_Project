// routes/auth.js - Authentication routes
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { dbHelpers } = require('../database');

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production';
const ADMIN_SECRET = process.env.PLAIN_ADMIN_SECRET || '121212';

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Invalid file type. Only images and documents are allowed.'));
  }
});

// POST /api/auth/signup
router.post('/signup', upload.single('proof'), async (req, res) => {
  try {
    const { fullName, email, barNumber, password, userType } = req.body;
    
    if (!fullName || !email || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if user already exists
    const existingUser = await dbHelpers.getUserByEmail(email);
    const existingPending = await dbHelpers.getPendingRequestByEmail(email);
    
    if (existingUser || existingPending) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);
    
    // Handle file upload
    const proofPath = req.file ? `/uploads/${req.file.filename}` : null;
    
    const finalUserType = userType || 'professional';
    
    // If user type is 'user', auto-approve (create directly in users table)
    if (finalUserType === 'user') {
      const user = await dbHelpers.createUser({
        fullName,
        email,
        barNumber: barNumber || null,
        passwordHash,
        proofPath,
        userType: finalUserType
      });
      
      return res.status(201).json({
        message: 'Signup successful',
        verified: true,
        userId: user.id
      });
    }
    
    // For professionals, add to pending requests
    const pendingRequest = await dbHelpers.createPendingRequest({
      fullName,
      email,
      barNumber: barNumber || null,
      passwordHash,
      proofPath,
      userType: finalUserType
    });

    res.status(201).json({
      message: 'Signup request submitted. Pending admin verification.',
      verified: false,
      userId: pendingRequest.id
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: error.message || 'Signup failed' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    // Check approved users first
    const user = await dbHelpers.getUserByEmail(email);
    
    if (!user) {
      // Check if user is pending
      const pending = await dbHelpers.getPendingRequestByEmail(email);
      if (pending) {
        return res.status(403).json({
          verified: false,
          message: 'User not yet approved by admin'
        });
      }
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      verified: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        barNumber: user.barNumber,
        userType: user.userType
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: error.message || 'Login failed' });
  }
});

// GET /api/auth/admin/pending
router.get('/admin/pending', async (req, res) => {
  try {
    const { adminId, adminPassword } = req.query;
    
    if (adminPassword !== ADMIN_SECRET) {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }

    const pendingUsers = await dbHelpers.getAllPendingRequests();
    
    res.json({
      ok: true,
      pendingUsers
    });
  } catch (error) {
    console.error('Error fetching pending users:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch pending users' });
  }
});

// POST /api/auth/admin/approve
router.post('/admin/approve', async (req, res) => {
  try {
    const { adminId, adminPassword, email } = req.body;
    
    if (adminPassword !== ADMIN_SECRET) {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }

    if (!email) {
      return res.status(400).json({ error: 'Email required' });
    }

    const user = await dbHelpers.approveUser(email);
    
    res.json({
      ok: true,
      message: `User ${email} has been approved`
    });
  } catch (error) {
    console.error('Error approving user:', error);
    res.status(500).json({ error: error.message || 'Failed to approve user' });
  }
});

module.exports = router;

