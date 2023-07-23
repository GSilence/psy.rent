import React from 'react';
import PropTypes from 'prop-types';


function PaymentPage({ onSelectLocation, locations, selectedLocation }) {
  return (
    <div>
      1
    </div>
  );
}


PaymentPage.propTypes = {
  onSelectLocation: PropTypes.func.isRequired,
  locations: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  selectedLocation: PropTypes.shape(),
};

PaymentPage.defaultProps = {
  selectedLocation: null,
};


export default PaymentPage;
