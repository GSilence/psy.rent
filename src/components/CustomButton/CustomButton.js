/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import PropTypes from 'prop-types';
import './CustomButton.css';


function CustomButton({
  type, text, onClick, disabled, style, icon,
}) {
  let background = '#322c92';
  let color = '#fff';
  let cursor = 'pointer';
  if (disabled) {
    cursor = 'not-allowed';
  }

  if (type === 'primary') {
    background = '#322c92';
    color = '#fff';
    if (disabled) {
      background = 'rgba(0, 0, 0, 0.04)';
      color = 'rgba(0, 0, 0, 0.25)';
    }
    return (
      <div
        className="button-wrapper-primary"
        style={{
          background, color, cursor, ...style,
        }}
        onClick={disabled ? () => {} : onClick}
      >
        {icon}
        {text}
      </div>
    );
  }

  if (type === 'default') {
    background = '#fff';
    color = '#212121';
    if (disabled) {
      background = 'rgba(0, 0, 0, 0.04)';
      color = 'rgba(0, 0, 0, 0.25)';
    }
    return (
      <div
        className="button-wrapper-default"
        style={{
          background, color, cursor, ...style,
        }}
        onClick={disabled ? () => {} : onClick}
      >
        {icon}
        {text}
      </div>
    );
  }

  if (type === 'danger') {
    background = '#ff4d4f';
    color = '#fff';
    if (disabled) {
      background = 'rgba(0, 0, 0, 0.04)';
      color = 'rgba(0, 0, 0, 0.25)';
    }
    return (
      <div
        className="button-wrapper-danger"
        style={{
          background, color, cursor, ...style,
        }}
        onClick={disabled ? () => {} : onClick}
      >
        {icon}
        {text}
      </div>
    );
  }

  return <div />;
}

CustomButton.propTypes = {
  type: PropTypes.string,
  text: PropTypes.string,
  icon: PropTypes.shape(),
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  style: PropTypes.shape(),
};

CustomButton.defaultProps = {
  type: 'default',
  text: 'Кнопка',
  icon: null,
  onClick: () => {},
  disabled: false,
  style: {},
};

export default CustomButton;
