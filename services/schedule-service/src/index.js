import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
app.use(express.json());
let schedules = [];
app.post('/', (req, res) => {
  const { day, start, end } = req.body;
  schedules.push({ id: schedules.length + 1, day, start, end });
  res.json({ message: 'Schedule created' });
});
app.put('/:id', (req, res) => {
  const { id } = req.params;
  schedules = schedules.map(s => s.id == id ? { ...s, ...req.body } : s);
  res.json({ message: 'Schedule updated' });
});
app.delete('/:id', (req, res) => {
  const { id } = req.params;
  schedules = schedules.filter(s => s.id != id);
  res.json({ message: 'Schedule deleted' });
});
app.get('/', (req, res) => res.json(schedules));
app.listen(4003, () => console.log('Schedule Service on port 4003'));
