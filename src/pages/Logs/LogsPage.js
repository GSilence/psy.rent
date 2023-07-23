import React from 'react';
import PropTypes from 'prop-types';


function LogsPage({ onSelectLocation, locations, selectedLocation }) {
  return (
    <div>
      1
    </div>
  );
}


LogsPage.propTypes = {
  onSelectLocation: PropTypes.func.isRequired,
  locations: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  selectedLocation: PropTypes.shape(),
};

LogsPage.defaultProps = {
  selectedLocation: null,
};


export default LogsPage;
