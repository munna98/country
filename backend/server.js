const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Route: Get all countries with all required fields
app.get('/api/countries', async (req, res) => {
  try {
    const fetch = (await import('node-fetch')).default;
    // Request all the fields we need
    const response = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,population,languages,flags,cca3');
    
    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log(`✅ Fetched ${data.length} countries`);
    res.json(data);
  } catch (error) {
    console.error('❌ Error fetching countries:', error.message);
    res.status(500).json({ error: 'Failed to fetch countries', details: error.message });
  }
});

// Route: Get country by name
app.get('/api/countries/:name', async (req, res) => {
  try {
    const fetch = (await import('node-fetch')).default;
    const response = await fetch(`https://restcountries.com/v3.1/name/${req.params.name}?fields=name,capital,region,subregion,population,languages,flags,cca3`);
    
    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data[0]);
  } catch (error) {
    console.error('❌ Error fetching country:', error.message);
    res.status(500).json({ error: 'Failed to fetch country', details: error.message });
  }
});

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Country Explorer API is running!' });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📍 Test it: http://localhost:${PORT}/api/countries`);
});