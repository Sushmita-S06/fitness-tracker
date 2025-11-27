// server/index.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Simple in-memory store (dev only)
let activities = [
  { id: uuidv4(), name: 'Walking', calories: 120, date: '2025-11-24' },
  { id: uuidv4(), name: 'Cycling', calories: 300, date: '2025-11-25' }
];

// GET /activities
app.get('/activities', (req, res) => {
  res.json(activities);
});

// POST /activities  body: { name, calories, date? }
app.post('/activities', (req, res) => {
  const { name, calories, date } = req.body;
  if (!name || typeof calories !== 'number') {
    return res.status(400).json({ error: 'name and calories (number) are required' });
  }
  const activity = { id: uuidv4(), name, calories, date: date || new Date().toISOString().slice(0,10) };
  activities.push(activity);
  res.status(201).json(activity);
});

// DELETE /activities/:id
app.delete('/activities/:id', (req, res) => {
  const { id } = req.params;
  const before = activities.length;
  activities = activities.filter(a => a.id !== id);
  if (activities.length === before) return res.status(404).json({ error: 'Not found' });
  res.json({ success: true });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
