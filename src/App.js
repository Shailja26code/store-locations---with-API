import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'; // Import React Router
import Header from './components/Header'; // Header component
import MainPage from './components/MainPage'; // Home page component
import LocationsPage from './components/LocationsPage'; // Locations overlay
import StorePage from './components/StorePage'; // Store-specific page
import './style.css'; // Styles
import Footer from './components/Footer';

function App() {
  const [showLocations, setShowLocations] = useState(false); // State to show/hide locations overlay

  // Ensure the body scroll is never disabled, even when overlay is active
  useEffect(() => {
    if (showLocations) {
      document.body.style.overflowY = 'auto'; // Keep the body scroll enabled for home page
    }
    
    // Clean up when component unmounts
    return () => {
      document.body.style.overflowY = 'auto'; // Ensure scrolling is always available after component unmounts
    };
  }, [showLocations]);

  // Function to show locations page (triggered by Locations button in Header)
  const handleLocationsClick = () => {
    setShowLocations(true); // Set to true to display the overlay
  };

  // Function to close locations page
  const handleCloseLocations = () => {
    setShowLocations(false); // Set to false to hide the overlay
  };

  return (
    <Router>
      <div className="app-container">
        {/* Add dim-background class when locations overlay is active */}
        <div className={showLocations ? 'dim-background content-container' : 'content-container'}>
          {/* The header with the Locations button */}
          <Header onLocationsClick={handleLocationsClick} />

          {/* Main content or home page */}
          <Routes>
            <Route path="/" element={<MainPage />} />
            {/* Route for a specific store */}
            <Route path="/store/:storeName" element={<StorePage />} />
          </Routes>
        </div>
        {/* Locations page overlay should appear if showLocations is true */}
        {showLocations && (
          <LocationsPage onClose={handleCloseLocations} />
        )}
        {/* Footer always displayed */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
