const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../db/database');

const router = express.Router();

// Get weekly plan by week_start date
router.get('/', (req, res) => {
  const { week_start } = req.query;
  if (!week_start) {
    return res.status(400).json({ error: 'week_start query parameter is required' });
  }

  let plan = db.prepare('SELECT * FROM weekly_plans WHERE week_start = ?').get(week_start);

  if (!plan) {
    // Auto-create plan for the week
    const id = uuidv4();
    db.prepare('INSERT INTO weekly_plans (id, week_start) VALUES (?, ?)').run(id, week_start);
    plan = { id, week_start };
  }

  const meals = db.prepare(
    'SELECT * FROM meals WHERE plan_id = ? ORDER BY day_of_week, CASE meal_type WHEN \'breakfast\' THEN 0 WHEN \'lunch\' THEN 1 WHEN \'dinner\' THEN 2 WHEN \'snack\' THEN 3 END'
  ).all(plan.id);

  res.json({ ...plan, meals });
});

// Create a new meal in a plan
router.post('/:planId/meals', (req, res) => {
  const { planId } = req.params;
  const { day_of_week, meal_type, title, description, calories } = req.body;

  const plan = db.prepare('SELECT * FROM weekly_plans WHERE id = ?').get(planId);
  if (!plan) {
    return res.status(404).json({ error: 'Plan not found' });
  }

  const id = uuidv4();
  db.prepare(
    'INSERT INTO meals (id, plan_id, day_of_week, meal_type, title, description, calories) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(id, planId, day_of_week, meal_type, title, description || null, calories || null);

  const meal = db.prepare('SELECT * FROM meals WHERE id = ?').get(id);
  res.status(201).json(meal);
});

// Update a meal
router.put('/meals/:mealId', (req, res) => {
  const { mealId } = req.params;
  const { title, description, calories } = req.body;

  const existing = db.prepare('SELECT * FROM meals WHERE id = ?').get(mealId);
  if (!existing) {
    return res.status(404).json({ error: 'Meal not found' });
  }

  db.prepare(
    'UPDATE meals SET title = ?, description = ?, calories = ? WHERE id = ?'
  ).run(
    title ?? existing.title,
    description ?? existing.description,
    calories ?? existing.calories,
    mealId
  );

  const meal = db.prepare('SELECT * FROM meals WHERE id = ?').get(mealId);
  res.json(meal);
});

// Toggle meal completion
router.patch('/meals/:mealId/toggle', (req, res) => {
  const { mealId } = req.params;

  const existing = db.prepare('SELECT * FROM meals WHERE id = ?').get(mealId);
  if (!existing) {
    return res.status(404).json({ error: 'Meal not found' });
  }

  const newStatus = existing.is_completed ? 0 : 1;
  const completedAt = newStatus ? new Date().toISOString() : null;

  db.prepare('UPDATE meals SET is_completed = ?, completed_at = ? WHERE id = ?')
    .run(newStatus, completedAt, mealId);

  const meal = db.prepare('SELECT * FROM meals WHERE id = ?').get(mealId);
  res.json(meal);
});

// Delete a meal
router.delete('/meals/:mealId', (req, res) => {
  const { mealId } = req.params;
  const result = db.prepare('DELETE FROM meals WHERE id = ?').run(mealId);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Meal not found' });
  }
  res.status(204).send();
});

module.exports = router;
