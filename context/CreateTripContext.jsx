import React, { createContext, useState, useContext } from 'react';

const CreateTripContext = createContext();

export const CreateTripProvider = ({ children }) => {
  const [tripData, setTripData] = useState({
    destination: null,
    selectedPlace: null,
  });

  return (
    <CreateTripContext.Provider value={{ tripData, setTripData }}>
      {children}
    </CreateTripContext.Provider>
  );
};

export const useCreateTrip = () => {
  const context = useContext(CreateTripContext);
  if (context === undefined) {
    throw new Error('useCreateTrip must be used within a CreateTripProvider');
  }
  return context;
};