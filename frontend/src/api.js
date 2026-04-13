const API_BASE = '/api';

// Plans & Meals
export async function fetchWeeklyPlan(weekStart) {
  const res = await fetch(`${API_BASE}/plans?week_start=${weekStart}`);
  if (!res.ok) throw new Error('Failed to fetch plan');
  return res.json();
}

export async function createMeal(planId, meal) {
  const res = await fetch(`${API_BASE}/plans/${planId}/meals`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(meal),
  });
  if (!res.ok) throw new Error('Failed to create meal');
  return res.json();
}

export async function updateMeal(mealId, data) {
  const res = await fetch(`${API_BASE}/plans/meals/${mealId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update meal');
  return res.json();
}

export async function toggleMeal(mealId) {
  const res = await fetch(`${API_BASE}/plans/meals/${mealId}/toggle`, {
    method: 'PATCH',
  });
  if (!res.ok) throw new Error('Failed to toggle meal');
  return res.json();
}

export async function deleteMeal(mealId) {
  const res = await fetch(`${API_BASE}/plans/meals/${mealId}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete meal');
}

// Weight Logs
export async function fetchWeightLogs() {
  const res = await fetch(`${API_BASE}/weight-logs`);
  if (!res.ok) throw new Error('Failed to fetch weight logs');
  return res.json();
}

export async function addWeightLog(data) {
  const res = await fetch(`${API_BASE}/weight-logs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to add weight log');
  return res.json();
}

export async function deleteWeightLog(id) {
  const res = await fetch(`${API_BASE}/weight-logs/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete weight log');
}

// Water
export async function fetchWater(date) {
  const res = await fetch(`${API_BASE}/water?date=${date}`);
  if (!res.ok) throw new Error('Failed to fetch water');
  return res.json();
}

export async function addWater(amount, date) {
  const res = await fetch(`${API_BASE}/water`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount, logged_at: date }),
  });
  if (!res.ok) throw new Error('Failed to add water');
  return res.json();
}

export async function undoWater(date) {
  const res = await fetch(`${API_BASE}/water/undo?date=${date}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to undo water');
  return res.json();
}

// Reminders
export async function fetchReminders() {
  const res = await fetch(`${API_BASE}/reminders`);
  if (!res.ok) throw new Error('Failed to fetch reminders');
  return res.json();
}

export async function saveReminder(data) {
  const res = await fetch(`${API_BASE}/reminders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to save reminder');
  return res.json();
}

export async function toggleReminder(id) {
  const res = await fetch(`${API_BASE}/reminders/${id}/toggle`, { method: 'PATCH' });
  if (!res.ok) throw new Error('Failed to toggle reminder');
  return res.json();
}

export async function deleteReminder(id) {
  const res = await fetch(`${API_BASE}/reminders/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete reminder');
}
