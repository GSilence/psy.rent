import React, { useState, useEffect } from 'react';
import SupportPage from './SupportPage';


function SupportModule() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <SupportPage />
    </>
  );
}


export default SupportModule;
