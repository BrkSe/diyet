const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../db/database');

const router = express.Router();

// Get all reminders
router.get('/', (req, res) => {
  const reminders = db.prepare('SELECT * FROM reminders ORDER BY time').all();
  res.json(reminders);
});

// Create or update a reminder
router.post('/', (req, res) => {
  const { meal_type, time } = req.body;
  if (!meal_type || !time) {
    return res.status(400).json({ error: 'meal_type and time are required' });
  }

  const existing = db.prepare('SELECT * FROM reminders WHERE meal_type = ?').get(meal_type);
  if (existing) {
    db.prepare('UPDATE reminders SET time = ?, is_active = 1 WHERE id = ?').run(time, existing.id);
    const updated = db.prepare('SELECT * FROM reminders WHERE id = ?').get(existing.id);
    return res.json(updated);
  }

  const id = uuidv4();
  db.prepare('INSERT INTO reminders (id, meal_type, time) VALUES (?, ?, ?)').run(id, meal_type, time);
  const reminder = db.prepare('SELECT * FROM reminders WHERE id = ?').get(id);
  res.status(201).json(reminder);
});

// Toggle reminder active state
router.patch('/:id/toggle', (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM reminders WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Reminder not found' });
  }

  db.prepare('UPDATE reminders SET is_active = ? WHERE id = ?').run(existing.is_active ? 0 : 1, id);
  const updated = db.prepare('SELECT * FROM reminders WHERE id = ?').get(id);
  res.json(updated);
});

// Delete a reminder
router.delete('/:id', (req, res) => {
  const result = db.prepare('DELETE FROM reminders WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Reminder not found' });
  }
  res.status(204).send();
});

module.exports = router;
