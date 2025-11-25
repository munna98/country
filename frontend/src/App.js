import React, { useState } from 'react';
import CountryList from './components/CountryList';
import CountryView from './pages/CountryView';

function App() {
  const [selectedCountry, setSelectedCountry] = useState(null);

  if (selectedCountry) {
    return (
      <CountryView 
        country={selectedCountry} 
        onBack={() => setSelectedCountry(null)} 
      />
    );
  }

  return (
    <CountryList onCountrySelect={setSelectedCountry} />
  );
}

export default App;