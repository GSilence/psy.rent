/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import PropTypes from 'prop-types';
import './Activation.css';


function Activation({
  onRedirect,
}) {
  return (
    <div className="passwordDesktop-wrapper">
      <div className="passwordDesktop-wrapper-part" style={{ width: '100%' }}>
        <div className="passwordDesktop-card" style={{ boxShadow: 'none' }}>
          <div className="passwordDesktop-card-inner" style={{ justifyContent: 'center' }}>
            <div className="passwordDesktop-no-card-title">Добро Пожаловать!</div>
            <div className="passwordDesktop-no-card-subTitle">Ваша учетная запись активирована!</div>
            <div onClick={onRedirect}>Перейти в профиль</div>
          </div>
        </div>
      </div>
    </div>
  );
}

Activation.propTypes = {
  onRedirect: PropTypes.func.isRequired,
};

export default Activation;
