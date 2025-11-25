// server.js
const express = require('express');
const cors = require('cors');
const countryRoutes = require('./routes/countryRoutes');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', countryRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Country Explorer API is running!' });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📍 Test it: http://localhost:${PORT}/api/countries`);
});