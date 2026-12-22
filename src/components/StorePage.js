import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDistanceFromLatLonInKm } from './LocationsPage';


const StorePage = () => {
  const { storeName } = useParams();
  const [store, setStore] = useState(null);
  const [nearbyStores, setNearbyStores] = useState([]);
  const navigate = useNavigate();

useEffect(() => {
  const fetchStore = async () => {
    try {
      const response = await fetch(
        'https://store-locations-api.onrender.com/stores'
      );
      if (!response.ok) throw new Error('Failed to load stores');

      const data = await response.json();
      const selectedStore = data.find((s) => s.name === storeName);
      setStore(selectedStore || null);

      if (selectedStore) {
        const storesWithDistance = data
          .filter((s) => s.name !== selectedStore.name)
          .map((s) => ({
            ...s,
            distance: getDistanceFromLatLonInKm(
              selectedStore.latitude,
              selectedStore.longitude,
              s.latitude,
              s.longitude
            ),
          }))
          .sort((a, b) => a.distance - b.distance);

        setNearbyStores(storesWithDistance.slice(0, 3));
      } else {
        setNearbyStores([]);
      }
    } catch (error) {
      console.error('Error fetching store data:', error);
      setStore(null);
      setNearbyStores([]);
    }
  };

  fetchStore();
}, [storeName]);

  const handleStoreClick = (storeName) => {
    navigate(`/store/${storeName}`);
    window.scrollTo(0, 0);
  };

  if (!store) return <div>Store not found</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1 style={{ textAlign: 'center' }}>{store.name}</h1>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '80%' }}>
        <div style={{ width: '50%' }}>
          <h3>Opening Hours</h3>
          <ul style={{ textAlign: 'left' }}>
            <li>Monday: 9:00 AM - 5:00 PM</li>
            <li>Tuesday: 9:00 AM - 5:00 PM</li>
            <li>Wednesday: 9:00 AM - 5:00 PM</li>
            <li>Thursday: 9:00 AM - 5:00 PM</li>
            <li>Friday: 9:00 AM - 5:00 PM</li>
            <li>Saturday: 10:00 AM - 3:00 PM</li>
            <li>Sunday: Closed</li>
          </ul>
          <h3>Address</h3>
          <p>{store.address}</p>
          <a
            href={store.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'blue', textDecoration: 'underline' }}
          >
            Directions to Store
          </a>
        </div>
        <div style={{ width: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src={store.image}
            alt={store.name}
            style={{ width: '100%', height: 'auto', maxWidth: '400px', maxHeight: '500px' }}
          />
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '30px', width: '80%' }}>
        <h3>Top 3 Stores Near {store.name}</h3>
        <div style={{ display: 'flex', justifyContent: 'space-around' }}>
          {nearbyStores.map((nearbyStore) => (
            <div
              key={nearbyStore.id}
              style={{ textAlign: 'center', width: '30%', cursor: 'pointer' }}
              onClick={() => handleStoreClick(nearbyStore.name)}
            >
              <h4>{nearbyStore.name}</h4>
              <p>{nearbyStore.address}</p>
              <p>Distance: {nearbyStore.distance.toFixed(2)} km</p>
              <img
                src={nearbyStore.image}
                alt={nearbyStore.name}
                style={{ width: '100%', height: 'auto', maxWidth: '150px', maxHeight: '150px' }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StorePage;
