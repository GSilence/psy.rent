/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';
import Rules from '../../../components/Rules/Rules';


function ShowRulesMoodal({ onCancelShowRules }) {
  return (
    <>
      <div className="shadow active" />
      <div className="modal-order modal-common show-block">
        <div className="modal-mobile">
          <div>
            <div className="modal-common__header">
              <h2>Правила</h2>
              <button className="action-close btn__close" onClick={onCancelShowRules} />
            </div>
            <Rules />
          </div>
        </div>
      </div>
    </>
  );
}

ShowRulesMoodal.propTypes = {
  onCancelShowRules: PropTypes.func.isRequired,
};

export default ShowRulesMoodal;
