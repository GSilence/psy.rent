import React, { useState, useEffect } from 'react';
import LocationPage from './LocationPage';


function LocationModule() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <LocationPage />
    </>
  );
}


export default LocationModule;
