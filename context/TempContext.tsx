import React, { createContext, ReactNode, useContext, useState } from 'react';

// 1. Define the shape of our context data
type TempContextType = {
  currentTemp: number;
  updateTemperature: (temp: number) => void;
};

// 2. Create the context with a default of undefined
const TempContext = createContext<TempContextType | undefined>(undefined);

// 3. The Provider component
export const TemperatureProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initializing with 32 as a baseline for your monitoring system
  const [currentTemp, setCurrentTemp] = useState<number>(32);

  const updateTemperature = (temp: number) => {
    // Optional: Add logic to prevent unrealistic readings (e.g., -50 or 100)
    setCurrentTemp(temp);
  };

  return (
    <TempContext.Provider value={{ currentTemp, updateTemperature }}>
      {children}
    </TempContext.Provider>
  );
};

// 4. Renamed hook to useTemp to match your Notification.tsx import
export const useTemp = () => {
  const context = useContext(TempContext);
  
  if (context === undefined) {
    throw new Error('useTemp must be used within a TemperatureProvider');
  }
  
  return context;
};