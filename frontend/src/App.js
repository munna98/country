import React, { useState, useEffect } from 'react';
import { Search, Globe } from 'lucide-react';

// API Base URL 
const API_BASE_URL = 'http://localhost:5000/api';

const CountryCard = ({ country, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-lg border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer p-4 flex items-center gap-4"
    >
      <div className="relative w-20 h-14 flex-shrink-0 overflow-hidden rounded">
        <img 
          src={country.flags.svg} 
          alt={`${country.name.common} flag`}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-base text-gray-900">{country.name.common}</h3>
        <p className="text-sm text-gray-500">{country.region}</p>
      </div>
      <div className="text-sm text-gray-600">
        {country.population.toLocaleString()}
      </div>
    </div>
  );
}; 

const CountryDetail = ({ country, onBack }) => {
  const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
  
  return (
    <div className="max-w-3xl mx-auto">
      <button 
        onClick={onBack}
        className="mb-6 text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2"
      >
        ← Back
      </button>
      
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <img 
          src={country.flags.svg} 
          alt={`${country.name.common} flag`}
          className="w-full h-64 object-cover"
        />
        
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">{country.name.common}</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Capital</p>
              <p className="text-lg text-gray-900">{country.capital ? country.capital[0] : 'N/A'}</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-500 mb-1">Region</p>
              <p className="text-lg text-gray-900">{country.region}</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-500 mb-1">Population</p>
              <p className="text-lg text-gray-900">{country.population.toLocaleString()}</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-500 mb-1">Languages</p>
              <p className="text-lg text-gray-900">{languages}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const regions = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  // Fetch countries from backend
  useEffect(() => {
    fetch(`${API_BASE_URL}/countries`)
      .then(response => {
        if (!response.ok) throw new Error('Failed to fetch countries');
        return response.json();
      })
      .then(data => {
        // Ensure data is an array
        if (Array.isArray(data)) {
          setCountries(data);
          setFilteredCountries(data);
        } else {
          throw new Error('Invalid data format received');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching countries:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Filter countries based on search and region
  useEffect(() => {
    let filtered = countries;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(country =>
        country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by region
    if (selectedRegion !== 'All') {
      filtered = filtered.filter(country => country.region === selectedRegion);
    }

    setFilteredCountries(filtered);
  }, [searchTerm, selectedRegion, countries]);

  const handleCountryClick = (country) => {
    setSelectedCountry(country);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Globe className="w-16 h-16 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-xl text-gray-600">Loading countries...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Error Loading Countries</h2>
          <p className="text-gray-600 mb-4">{error}</p>
        </div>
      </div>
    );
  }

  if (selectedCountry) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <CountryDetail 
          country={selectedCountry} 
          onBack={() => setSelectedCountry(null)} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md mb-8">
        <div className="container mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <Globe className="w-8 h-8 text-blue-500" />
            Country Explorer
          </h1>
          <p className="text-gray-600 mt-2">Discover countries around the world</p>
        </div>
      </header>

      <div className="container mx-auto px-6 pb-12">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for a country..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Region Filter */}
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {regions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredCountries.length} of {countries.length} countries
          </div>
        </div>

        {/* Country Grid */}
        {filteredCountries.length === 0 ? (
          <div className="text-center py-12">
            <Globe className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No countries found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredCountries.map(country => (
              <CountryCard 
                key={country.cca3} 
                country={country}
                onClick={() => handleCountryClick(country)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;