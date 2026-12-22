import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


// Function to calculate distance between two lat/long points using the Haversine formula
export const getDistanceFromLatLonInKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Helper function to convert degrees to radians
const deg2rad = (deg) => deg * (Math.PI / 180);

const LocationsPage = ({ onClose }) => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

 useEffect(() => {
  const fetchStores = async () => {
    try {
  const response = await fetch(
    'https://store-locations-api.onrender.com/stores',
    { cache: 'no-store' }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch stores');
  }

  const data = await response.json();
  setStores(data);

} catch (err) {
  console.error('Error fetching stores:', err);
  setError('Unable to load stores. Please try again.');

} finally {
  setLoading(false);
}
  };

  fetchStores();
}, []);

  const filteredStores = stores.filter((store) =>
    store.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStoreClick = (storeName) => {
    navigate(`/store/${storeName}`);
    onClose();
  };

  return (
    <div className="locations-overlay">
      <div className="overlay-content">
        <button className="close-btn" onClick={onClose}>Close</button>
        <input
          className="store-search"
          type="text"
          placeholder="Search store"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
   <div className="store-list">
  {loading ? (
    <p>Loading stores...</p>
  ) : error ? (
    <p>{error}</p>
  ) : (
    filteredStores.map((store) => ( 
            <div
              key={store.id}
              className="store-card"
              onClick={() => handleStoreClick(store.name)}
            >
              <img src={store.image} alt={store.name} />
              <div className="store-details">
                <h3>{store.name}</h3>
                <a href={store.mapLink} target="_blank" rel="noopener noreferrer">
                  {store.address}
                </a>
              </div>
            </div>
           ))
  )}
        </div>
      </div>
    </div>
  );
};

export default LocationsPage;
