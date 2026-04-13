const express = require('express');
const cors = require('cors');
const plansRouter = require('./routes/plans');
const weightLogsRouter = require('./routes/weightLogs');
const waterRouter = require('./routes/water');
const remindersRouter = require('./routes/reminders');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/plans', plansRouter);
app.use('/api/weight-logs', weightLogsRouter);
app.use('/api/water', waterRouter);
app.use('/api/reminders', remindersRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Diyet API running on http://localhost:${PORT}`);
});
