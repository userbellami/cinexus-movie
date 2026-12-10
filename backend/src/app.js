const express = require('express');
const app = express();
app.use(express.json());

const movieRoutes = require('./routes/movieRoutes');
app.use('/api/movies', movieRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

module.exports = app;
