import React, { useState, useEffect } from 'react';
import SupportPage from './SupportPage';
import Loader from '../../components/Loader/Loader';


function SupportModule() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <SupportPage />
      {isLoading && <Loader />}
    </>
  );
}


export default SupportModule;
