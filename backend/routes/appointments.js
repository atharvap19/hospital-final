const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/db');

// Validation rules
const appointmentValidation = [
  body('patient_name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 100 }),
  body('patient_phone').trim().notEmpty().withMessage('Phone is required').matches(/^[0-9+\-\s()]{7,20}$/),
  body('patient_email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('department_id').notEmpty().withMessage('Department is required'),
  body('doctor_id').notEmpty().withMessage('Doctor is required'),
  body('appointment_date').isDate().withMessage('Valid date is required'),
];

// GET all appointments
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT a.*, d.name as department_name, doc.name as doctor_name
      FROM appointments a
      LEFT JOIN departments d ON a.department_id = d.id
      LEFT JOIN doctors doc ON a.doctor_id = doc.id
      ORDER BY a.created_at DESC
    `);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST create new appointment
router.post('/', appointmentValidation, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { patient_name, patient_phone, patient_email, department_id, doctor_id, appointment_date, appointment_time, message } = req.body;

  try {
    const [result] = await pool.query(
      `INSERT INTO appointments (patient_name, patient_phone, patient_email, department_id, doctor_id, appointment_date, appointment_time, message)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [patient_name, patient_phone, patient_email, department_id, doctor_id, appointment_date, appointment_time || null, message || null]
    );

    const [newAppointment] = await pool.query(
      `SELECT a.*, d.name as department_name, doc.name as doctor_name
       FROM appointments a
       LEFT JOIN departments d ON a.department_id = d.id
       LEFT JOIN doctors doc ON a.doctor_id = doc.id
       WHERE a.id = ?`,
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully! We will contact you shortly.',
      data: newAppointment[0]
    });
  } catch (error) {
    console.error('Error creating appointment:', error);
    res.status(500).json({ success: false, message: 'Failed to book appointment. Please try again.' });
  }
});

// PATCH update appointment status
router.patch('/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid status' });
  }

  try {
    await pool.query('UPDATE appointments SET status = ? WHERE id = ?', [status, id]);
    res.json({ success: true, message: 'Appointment status updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
