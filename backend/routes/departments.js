const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// GET all departments
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM departments ORDER BY name');
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching departments:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET single department with its doctors
router.get('/:id', async (req, res) => {
  try {
    const [dept] = await pool.query('SELECT * FROM departments WHERE id = ?', [req.params.id]);

    if (dept.length === 0) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }

    const [doctors] = await pool.query(
      'SELECT * FROM doctors WHERE department_id = ? AND available = TRUE',
      [req.params.id]
    );

    res.json({ success: true, data: { ...dept[0], doctors } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
