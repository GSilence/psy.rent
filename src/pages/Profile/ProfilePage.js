import React from 'react';
import PropTypes from 'prop-types';


function ProfilePage({ onSelectLocation, locations, selectedLocation }) {
  return (
    <div>
      1
    </div>
  );
}


ProfilePage.propTypes = {
  onSelectLocation: PropTypes.func.isRequired,
  locations: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  selectedLocation: PropTypes.shape(),
};

ProfilePage.defaultProps = {
  selectedLocation: null,
};


export default ProfilePage;
