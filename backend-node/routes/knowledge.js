// routes/knowledge.js - Knowledge base routes
const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { dbHelpers } = require('../database');

// POST /api/knowledge/add - Add a fact (protected)
router.post('/add', authenticateToken, async (req, res) => {
  try {
    const { fact } = req.body;
    const userId = req.user.userId;
    
    if (!fact || !fact.trim()) {
      return res.status(400).json({ error: 'Fact is required' });
    }

    const result = await dbHelpers.addFact(userId, fact.trim());
    
    res.status(201).json({
      success: true,
      message: 'Fact added successfully',
      ...result
    });
  } catch (error) {
    console.error('Error adding fact:', error);
    res.status(500).json({ error: error.message || 'Failed to add fact' });
  }
});

// GET /api/knowledge/list - Get user's facts (protected)
router.get('/list', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const facts = await dbHelpers.getFactsByUser(userId);
    
    res.json({
      facts
    });
  } catch (error) {
    console.error('Error getting facts:', error);
    res.status(500).json({ error: error.message || 'Failed to get facts' });
  }
});

module.exports = router;

