const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// GET active testimonials
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM testimonials WHERE is_active = TRUE ORDER BY created_at DESC'
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
