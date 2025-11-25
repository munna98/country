import React from 'react';
import { ChevronLeft } from 'lucide-react';

function CountryView({ country, onBack }) {
  const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
  const subregion = country.subregion || 'N/A';
  
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={onBack}
          className="mb-6 text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to List
        </button>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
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
                <p className="text-sm text-gray-500 mb-1">Subregion</p>
                <p className="text-lg text-gray-900">{subregion}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Population</p>
                <p className="text-lg text-gray-900">{country.population.toLocaleString()}</p>
              </div>
              
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500 mb-1">Languages</p>
                <p className="text-lg text-gray-900">{languages}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CountryView;