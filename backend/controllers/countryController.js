// controllers/countryController.js

// Get all countries
const getAllCountries = async (req, res) => {
  try {
    const fetch = (await import('node-fetch')).default;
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
};

// Get country by name
const getCountryByName = async (req, res) => {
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
};

module.exports = {
  getAllCountries,
  getCountryByName
};