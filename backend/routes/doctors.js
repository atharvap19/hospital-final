const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// GET all doctors
router.get('/', async (req, res) => {
  try {
    const { department_id } = req.query;
    let query = `
      SELECT d.*, dep.name as department_name
      FROM doctors d
      LEFT JOIN departments dep ON d.department_id = dep.id
      WHERE d.available = TRUE
    `;
    const params = [];

    if (department_id) {
      query += ' AND d.department_id = ?';
      params.push(department_id);
    }

    query += ' ORDER BY d.name';

    const [rows] = await pool.query(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching doctors:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET single doctor
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT d.*, dep.name as department_name
       FROM doctors d
       LEFT JOIN departments dep ON d.department_id = dep.id
       WHERE d.id = ?`,
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
