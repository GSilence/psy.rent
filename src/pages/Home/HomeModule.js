import React, { useState, useEffect } from 'react';
import { config } from '../../utils/config';


function HomeModule() {
  const [isMobile] = useState(window.innerWidth <= config.mobileWidth);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);


  if (isMobile) {
    return <div />;
  }
  return (
    <div />
  );
}


export default HomeModule;
