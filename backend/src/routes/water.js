const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../db/database');

const router = express.Router();

// Get water logs for a specific date
router.get('/', (req, res) => {
  const { date } = req.query;
  if (!date) {
    return res.status(400).json({ error: 'date query parameter is required' });
  }

  const logs = db.prepare(
    "SELECT * FROM water_logs WHERE logged_at = ? ORDER BY created_at"
  ).all(date);

  const total = logs.reduce((sum, l) => sum + l.amount, 0);
  res.json({ date, logs, total });
});

// Add a water log
router.post('/', (req, res) => {
  const { amount, logged_at } = req.body;
  if (!logged_at) {
    return res.status(400).json({ error: 'logged_at is required' });
  }

  const id = uuidv4();
  db.prepare(
    'INSERT INTO water_logs (id, amount, logged_at) VALUES (?, ?, ?)'
  ).run(id, amount || 250, logged_at);

  const log = db.prepare('SELECT * FROM water_logs WHERE id = ?').get(id);

  const total = db.prepare(
    "SELECT COALESCE(SUM(amount), 0) as total FROM water_logs WHERE logged_at = ?"
  ).get(logged_at).total;

  res.status(201).json({ log, total });
});

// Delete last water log for a date
router.delete('/undo', (req, res) => {
  const { date } = req.query;
  if (!date) {
    return res.status(400).json({ error: 'date query parameter is required' });
  }

  const last = db.prepare(
    "SELECT id FROM water_logs WHERE logged_at = ? ORDER BY created_at DESC LIMIT 1"
  ).get(date);

  if (!last) {
    return res.status(404).json({ error: 'No water log found' });
  }

  db.prepare('DELETE FROM water_logs WHERE id = ?').run(last.id);

  const total = db.prepare(
    "SELECT COALESCE(SUM(amount), 0) as total FROM water_logs WHERE logged_at = ?"
  ).get(date).total;

  res.json({ total });
});

module.exports = router;
