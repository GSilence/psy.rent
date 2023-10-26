import React, { useState, useEffect } from 'react';
import RulesPage from './RulesPage';
import Loader from '../../components/Loader/Loader';


function RulesModule() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <RulesPage />
      {isLoading && <Loader />}
    </>
  );
}


export default RulesModule;
