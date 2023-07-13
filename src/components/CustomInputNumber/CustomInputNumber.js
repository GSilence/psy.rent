/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useState, useEffect } from 'react';
import { InputNumber, Form } from 'antd';
import { CloseCircleFilled } from '@ant-design/icons';
import PropTypes from 'prop-types';
import './CustomInputNumber.css';


function CustomInputNumber({
  label, placeholder, fieldName, isDisabled, onChange, style, initialValue, minValue, isRequired,
}) {
  const [value, setValue] = useState(null);

  useEffect(() => {
    setValue(initialValue);
  }, []);


  const onValueChange = (newValue) => {
    if (onChange) {
      onChange(newValue);
    }
    setValue(newValue);
  };

  if (value !== null) {
    return (
      <Form.Item name={fieldName} style={{ ...style }} initialValue={initialValue}>
        <div className="customInputNumber-padding">
          <div className="customInputNumber-padding-hint">{isRequired ? `${label} *` : label}</div>
          <InputNumber
            disabled={isDisabled}
            value={value}
            autoFocus
            onChange={(e) => onValueChange(e)}
            min={minValue}
          />
          {!isDisabled && <div className="customInputNumber-padding-close"><CloseCircleFilled onClick={() => onValueChange(null)} style={{ color: '#bfbfbf' }} /></div>}
        </div>
      </Form.Item>
    );
  }
  return (
    <Form.Item name={fieldName} style={{ ...style }} initialValue={initialValue}>
      <div className="customInputNumber">
        <InputNumber
          value={value}
          placeholder={isRequired ? `${placeholder} *` : placeholder}
          onChange={(e) => onValueChange(e)}
          disabled={isDisabled}
          min={minValue}
        />
      </div>
    </Form.Item>
  );
}

CustomInputNumber.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  fieldName: PropTypes.string,
  isDisabled: PropTypes.bool,
  onChange: PropTypes.func,
  style: PropTypes.shape(),
  initialValue: PropTypes.number,
  minValue: PropTypes.number,
  isRequired: PropTypes.bool,
};

CustomInputNumber.defaultProps = {
  label: 'Поле',
  placeholder: 'Поле',
  fieldName: 'fieldName',
  isDisabled: false,
  onChange: null,
  style: {},
  initialValue: null,
  minValue: -999,
  isRequired: false,
};

export default CustomInputNumber;
