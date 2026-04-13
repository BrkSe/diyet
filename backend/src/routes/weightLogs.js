const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../db/database');

const router = express.Router();

// Get all weight logs
router.get('/', (req, res) => {
  const logs = db.prepare('SELECT * FROM weight_logs ORDER BY logged_at DESC').all();
  res.json(logs);
});

// Add a weight log
router.post('/', (req, res) => {
  const { weight, waist, hip, logged_at } = req.body;

  if (!weight || !logged_at) {
    return res.status(400).json({ error: 'weight and logged_at are required' });
  }

  const id = uuidv4();
  db.prepare(
    'INSERT INTO weight_logs (id, weight, waist, hip, logged_at) VALUES (?, ?, ?, ?, ?)'
  ).run(id, weight, waist || null, hip || null, logged_at);

  const log = db.prepare('SELECT * FROM weight_logs WHERE id = ?').get(id);
  res.status(201).json(log);
});

// Delete a weight log
router.delete('/:id', (req, res) => {
  const result = db.prepare('DELETE FROM weight_logs WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Log not found' });
  }
  res.status(204).send();
});

module.exports = router;
