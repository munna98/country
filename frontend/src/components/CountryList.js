import React, { useState, useEffect } from 'react';
import { Search, Globe } from 'lucide-react';
import CountryTable from './CountryTable';

const API_BASE_URL = 'http://localhost:5000/api';
const ITEMS_PER_PAGE = 10;

function CountryList({ onCountrySelect }) {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const regions = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  useEffect(() => {
    fetch(`${API_BASE_URL}/countries`)
      .then(response => {
        if (!response.ok) throw new Error('Failed to fetch countries');
        return response.json();
      })
      .then(data => {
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

  useEffect(() => {
    let filtered = countries;

    if (searchTerm) {
      filtered = filtered.filter(country =>
        country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedRegion !== 'All') {
      filtered = filtered.filter(country => country.region === selectedRegion);
    }

    setFilteredCountries(filtered);
    setCurrentPage(1);
  }, [searchTerm, selectedRegion, countries]);

  const totalPages = Math.ceil(filteredCountries.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCountries = filteredCountries.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  return (
    <div className=" min-h-screen bg-gray-50">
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
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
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
            Showing {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredCountries.length)} of {filteredCountries.length} countries
          </div>
        </div>

        {filteredCountries.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <Globe className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No countries found</p>
          </div>
        ) : (
          <CountryTable 
            countries={paginatedCountries}
            onCountryClick={onCountrySelect}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
}

export default CountryList;