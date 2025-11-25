// routes/countryRoutes.js
const express = require('express');
const router = express.Router();
const { getAllCountries, getCountryByName } = require('../controllers/countryController');

// Get all countries
router.get('/countries', getAllCountries);

// Get country by name
router.get('/countries/:name', getCountryByName);

module.exports = router;