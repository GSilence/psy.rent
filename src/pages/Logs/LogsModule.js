import React, { useState, useEffect } from 'react';
import LogsPage from './LogsPage';


function LogsModule() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <LogsPage />
    </>
  );
}


export default LogsModule;
