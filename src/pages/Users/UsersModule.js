import React, { useState, useEffect } from 'react';
import UsersPage from './UsersPage';


function UsersModule() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <UsersPage />
    </>
  );
}


export default UsersModule;
