import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CountryDetail = () => {
  const { code } = useParams();
  const navigate = useNavigate();
  
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Local storage bucket list tracking hooks
  const [isAdded, setIsAdded] = useState(false);
  const [isVisited, setIsVisited] = useState(false);

  useEffect(() => {
    const fetchCountryDetail = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://restcountries.com/v3.1/alpha/${code}`);
        if (response.data && response.data.length > 0) {
          const data = response.data[0];
          setCountry(data);
          
          // Check existing bucket status from localStorage
          const bucketList = JSON.parse(localStorage.getItem('bucketList') || '[]');
          const item = bucketList.find(c => c.cca3 === data.cca3);
          if (item) {
            setIsAdded(true);
            setIsVisited(item.visited || false);
          }
        }
      } catch (error) {
        console.error('Error fetching individual country stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCountryDetail();
  }, [code]);

  const toggleBucketList = () => {
    const bucketList = JSON.parse(localStorage.getItem('bucketList') || '[]');
    
    if (isAdded) {
      // Remove from bucket
      const updatedList = bucketList.filter(c => c.cca3 !== country.cca3);
      localStorage.setItem('bucketList', JSON.stringify(updatedList));
      setIsAdded(false);
      setIsVisited(false);
    } else {
      // Add new record to bucket
      const newItem = {
        cca3: country.cca3,
        name: country.name.common,
        flags: country.flags,
        visited: false
      };
      bucketList.push(newItem);
      localStorage.setItem('bucketList', JSON.stringify(bucketList));
      setIsAdded(true);
    }
  };

  const toggleVisitedStatus = () => {
    const bucketList = JSON.parse(localStorage.getItem('bucketList') || '[]');
    const updatedList = bucketList.map(c => {
      if (c.cca3 === country.cca3) {
        return { ...c, visited: !isVisited };
      }
      return c;
    });
    localStorage.setItem('bucketList', JSON.stringify(updatedList));
    setIsVisited(!isVisited);
  };

  if (loading) return <h3 style={{ textAlign: 'center', marginTop: '50px', color: '#6b7280' }}>Loading country profiles...</h3>;
  if (!country) return <h3 style={{ textAlign: 'center', marginTop: '50px', color: '#dc2626' }}>Country data not found.</h3>;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <button 
        onClick={() => navigate(-1)}
        style={{ padding: '8px 16px', background: '#e5e7eb', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '20px' }}
      >
        ← Back to Grid
      </button>

      <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
        <img 
          src={country.flags.png} 
          alt={country.name.common} 
          style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }}
        />
        
        <div style={{ padding: '30px' }}>
          <h1 style={{ margin: '0 0 10px 0', color: '#0f766e' }}>{country.name.common}</h1>
          <p style={{ fontSize: '18px', color: '#4b5563', margin: '0 0 24px 0' }}>📍 Official Capital: {country.capital?.[0] || 'None'}</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px', background: '#f9fafb', padding: '15px', borderRadius: '8px' }}>
            <p style={{ margin: 0 }}><strong>Region:</strong> {country.region} ({country.subregion})</p>
            <p style={{ margin: 0 }}><strong>Total Population:</strong> {country.population.toLocaleString()}</p>
            <p style={{ margin: 0 }}><strong>Languages:</strong> {country.languages ? Object.values(country.languages).join(', ') : 'N/A'}</p>
            <p style={{ margin: 0 }}><strong>Currencies:</strong> {country.currencies ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol})`).join(', ') : 'N/A'}</p>
          </div>

          {/* Bucket List Action Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              onClick={toggleBucketList}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '6px',
                border: 'none',
                fontWeight: 'bold',
                fontSize: '16px',
                cursor: 'pointer',
                background: isAdded ? '#dc2626' : '#0f766e',
                color: '#fff'
              }}
            >
              {isAdded ? '❌ Remove from Bucket List' : '❤️ Add to Bucket List'}
            </button>

            {isAdded && (
              <button
                onClick={toggleVisitedStatus}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '6px',
                  border: '2px solid #0f766e',
                  fontWeight: 'bold',
                  fontSize: '16px',
                  cursor: 'pointer',
                  background: isVisited ? '#0f766e' : '#fff',
                  color: isVisited ? '#fff' : '#0f766e'
                }}
              >
                {isVisited ? '✓ Marked as Visited' : '○ Mark as Visited'}
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default CountryDetail;