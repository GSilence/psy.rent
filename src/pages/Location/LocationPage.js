import React from 'react';
import PropTypes from 'prop-types';


function LocationPage({ onSelectLocation, locations, selectedLocation }) {
  return (
    <div>
      1
    </div>
  );
}


LocationPage.propTypes = {
  onSelectLocation: PropTypes.func.isRequired,
  locations: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  selectedLocation: PropTypes.shape(),
};

LocationPage.defaultProps = {
  selectedLocation: null,
};


export default LocationPage;
