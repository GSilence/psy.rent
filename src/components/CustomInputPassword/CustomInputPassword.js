/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useState } from 'react';
import { Input, Form } from 'antd';
import PropTypes from 'prop-types';
import './CustomInputPassword.css';


function CustomInputPassword({
  label, placeholder, fieldName, isDisabled, onChange, style,
}) {
  const [value, setValue] = useState('');

  const onValueChange = (newValue) => {
    if (onChange) {
      onChange(newValue);
    }
    setValue(newValue);
  };

  if (value !== '') {
    return (
      <Form.Item name={fieldName} style={{ ...style }}>
        <div className="customInputPassword-padding" style={{ backgroundColor: isDisabled ? '#cecece' : '#f8f8f8' }}>
          <div className="customInputPassword-padding-hint">{label}</div>
          <Input.Password
            disabled={isDisabled}
            value={value}
            autoFocus
            placeholder={placeholder}
            onChange={(e) => onValueChange(e.target.value)}
          />
        </div>
      </Form.Item>
    );
  }
  return (
    <Form.Item name={fieldName} style={{ ...style }}>
      <div className="customInputPassword">
        <Input.Password
          value={value}
          autoFocus
          placeholder={placeholder}
          onChange={(e) => onValueChange(e.target.value)}
          disabled={isDisabled}
        />
      </div>
    </Form.Item>
  );
}

CustomInputPassword.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  fieldName: PropTypes.string,
  isDisabled: PropTypes.bool,
  onChange: PropTypes.func,
  style: PropTypes.shape(),
};

CustomInputPassword.defaultProps = {
  label: 'Пароль',
  placeholder: 'Пароль',
  fieldName: 'password',
  isDisabled: false,
  onChange: null,
  style: {},
};

export default CustomInputPassword;
