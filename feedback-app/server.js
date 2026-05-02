const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory feedback storage
let feedbacks = [];
let nextId = 1;

// POST /submit-feedback — receive and store feedback
app.post('/submit-feedback', (req, res) => {
  const { name, email, rating, text } = req.body;

  if (!name || !email || !rating || !text) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  const entry = {
    id: nextId++,
    name: name.trim(),
    email: email.trim(),
    rating: parseInt(rating),
    text: text.trim(),
    timestamp: new Date().toISOString()
  };

  feedbacks.push(entry);
  console.log(`[NEW] Feedback #${entry.id} from ${entry.name} — Rating: ${entry.rating}/5`);

  res.json({ success: true, message: 'Feedback submitted successfully!', id: entry.id });
});

// GET /feedbacks — return all feedback with analytics
app.get('/feedbacks', (req, res) => {
  const total = feedbacks.length;
  const avgRating = total
    ? parseFloat((feedbacks.reduce((sum, f) => sum + f.rating, 0) / total).toFixed(1))
    : 0;

  res.json({
    total,
    averageRating: avgRating,
    feedbacks: [...feedbacks].reverse()
  });
});

app.listen(PORT, () => {
  console.log(`\n✅ Feedback App running at: http://localhost:${PORT}`);
  console.log(`   Press Ctrl+C to stop.\n`);
});
