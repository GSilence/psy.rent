/* eslint-disable max-len */
import React from 'react';
// import PropTypes from 'prop-types';
import Rules from '../../components/Rules/Rules';


function RulesPage() {
// function SupportPage({ onSelectLocation, locations, selectedLocation }) {
  return (
    <div className="content">
      <div className="content-wrapper">
        <Rules />
      </div>
    </div>
  );
}


// SupportPage.propTypes = {
//   onSelectLocation: PropTypes.func.isRequired,
//   locations: PropTypes.arrayOf(PropTypes.shape()).isRequired,
//   selectedLocation: PropTypes.shape(),
// };

// SupportPage.defaultProps = {
//   selectedLocation: null,
// };


export default RulesPage;
