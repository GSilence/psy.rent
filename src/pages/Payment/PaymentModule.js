import React, { useState, useEffect } from 'react';
import PaymentPage from './PaymentPage';


function PaymentModule() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <PaymentPage />
    </>
  );
}


export default PaymentModule;
