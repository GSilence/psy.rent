/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useState, useEffect } from 'react';
import { Form } from 'antd';
import ru from 'react-phone-input-2/lang/es.json';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { CloseCircleFilled } from '@ant-design/icons';
import PropTypes from 'prop-types';
import './CustomPhoneInput.css';


function CustomPhoneInput({
  label, placeholder, fieldName, isDisabled, onChange, style, initialValue,
}) {
  const [value, setValue] = useState('');

  useEffect(() => {
    setValue(initialValue);
  }, []);


  const onValueChange = (newValue) => {
    if (onChange) {
      onChange(newValue);
    }
    setValue(newValue);
  };
  if (value && value !== '' && value !== 'null') {
    return (
      <Form.Item name={fieldName} style={{ ...style }} initialValue={initialValue}>
        <div className="customPhoneInput-padding" style={{ backgroundColor: isDisabled ? '#cecece' : '#f8f8f8' }}>
          <div className="customPhoneInput-padding-hint">{label}</div>
          <PhoneInput
            localization={ru}
            disableDropdown
            disabled={isDisabled}
            value={value}
            onChange={(e) => onValueChange(e)}
          />
          {!isDisabled && <div className="customPhoneInput-padding-close"><CloseCircleFilled onClick={() => onValueChange('')} style={{ color: '#bfbfbf' }} /></div>}
        </div>
      </Form.Item>
    );
  }
  return (
    <Form.Item name={fieldName} style={{ ...style }} initialValue={initialValue}>
      <div className="customPhoneInput">
        <PhoneInput
          localization={ru}
          disabled={isDisabled}
          value={value}
          disableDropdown
          placeholder={placeholder}
          onChange={(e) => onValueChange(e)}
        />
      </div>
    </Form.Item>
  );
}

CustomPhoneInput.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  fieldName: PropTypes.string,
  isDisabled: PropTypes.bool,
  onChange: PropTypes.func,
  style: PropTypes.shape(),
  initialValue: PropTypes.string,
};

CustomPhoneInput.defaultProps = {
  label: 'Поле',
  placeholder: 'Поле',
  fieldName: 'fieldName',
  isDisabled: false,
  onChange: null,
  style: {},
  initialValue: '',
};

export default CustomPhoneInput;
