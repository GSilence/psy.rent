import React from 'react';
import PropTypes from 'prop-types';


function LogsPageManager({ onSelectLocation, locations, selectedLocation }) {
  return (
    <div>
      1
    </div>
  );
}


LogsPageManager.propTypes = {
  onSelectLocation: PropTypes.func.isRequired,
  locations: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  selectedLocation: PropTypes.shape(),
};

LogsPageManager.defaultProps = {
  selectedLocation: null,
};


export default LogsPageManager;
