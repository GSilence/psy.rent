import React, { useState, useEffect } from 'react';
import UsersPage from './UsersPage';
import Loader from '../../components/Loader/Loader';


function UsersModule() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <UsersPage />
      {isLoading && <Loader />}
    </>
  );
}


export default UsersModule;
