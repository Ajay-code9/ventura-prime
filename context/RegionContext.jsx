import React, { createContext, useContext, useState, useEffect } from 'react';

const RegionContext = createContext(undefined);

export const RegionProvider = ({ children }) => {
  const [region, setRegionState] = useState('GLOBAL');

  // Automatically detect if user is likely from India (Mock logic - in real app use IP geolocation)
  useEffect(() => {
    // Defaulting to global for now, user can switch
    setRegionState('GLOBAL');
  }, []);

  const setRegion = (newRegion) => {
    setRegionState(newRegion);
  };

  const toggleRegion = () => {
    setRegionState(prev => prev === 'GLOBAL' ? 'INDIA' : 'GLOBAL');
  };

  const currency = region === 'INDIA' ? '₹' : '$';
  const currencyCode = region === 'INDIA' ? 'INR' : 'USD';
  const flag = region === 'INDIA' ? '🇮🇳' : '🌐';

  return (
    <RegionContext.Provider value={{ region, currency, currencyCode, flag, setRegion, toggleRegion }}>
      {children}
    </RegionContext.Provider>
  );
};

export const useRegion = () => {
  const context = useContext(RegionContext);
  if (!context) {
    throw new Error('useRegion must be used within a RegionProvider');
  }
  return context;
};
