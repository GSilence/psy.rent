import React, { useState, useEffect } from 'react';
import ProfilePage from './ProfilePage';


function ProfileModule() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <ProfilePage />
    </>
  );
}


export default ProfileModule;
