import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Explore = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  
  const [countries, setCountries] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [loading, setLoading] = useState(true);

  const regions = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          'https://restcountries.com/v3.1/all?fields=name,cca3,flags,population,region,capital'
        );
        setCountries(response.data);
      } catch (error) {
        console.error('Error fetching countries:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCountries();
  }, []);

  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    
    const matchesRegion = 
      selectedRegion === 'All' || country.region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Header Bar */}
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '2px solid #e5e7eb', paddingBottom: '15px', marginBottom: '20px' }}>
        <h1 style={{ margin: 0, color: '#0f766e' }}>WanderLog</h1>
        <button 
          onClick={logout}
          style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Logout
        </button>
      </header>

      {/* Control Panel */}
      <div style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text"
          placeholder="Search countries by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '16px', boxSizing: 'border-box' }}
        />

        {/* Region Filter Tabs */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                border: '1px solid #0f766e',
                background: selectedRegion === region ? '#0f766e' : '#fff',
                color: selectedRegion === region ? '#fff' : '#0f766e',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Content */}
      {loading ? (
        <h3 style={{ textAlign: 'center', color: '#6b7280', marginTop: '40px' }}>Loading countries data...</h3>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '20px'
        }}>
          {filteredCountries.map((country) => (
            <div 
              key={country.cca3}
              onClick={() => navigate(`/country/${country.cca3}`)}
              style={{
                background: '#fff',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                overflow: 'hidden',
                cursor: 'pointer',
                border: '1px solid #e5e7eb'
              }}
            >
              <img 
                src={country.flags.png} 
                alt={country.name.common} 
                style={{ width: '100%', height: '140px', objectFit: 'cover' }}
              />
              <div style={{ padding: '15px' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#111827', fontSize: '18px' }}>{country.name.common}</h3>
                <p style={{ margin: '4px 0', fontSize: '14px', color: '#4b5563' }}><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
                <p style={{ margin: '4px 0', fontSize: '14px', color: '#4b5563' }}><strong>Population:</strong> {country.population.toLocaleString()}</p>
                <p style={{ margin: '4px 0', fontSize: '14px', color: '#4b5563' }}><strong>Region:</strong> {country.region}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Explore;