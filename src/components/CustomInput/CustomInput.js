/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useState, useEffect } from 'react';
import { Input, Form, Tooltip } from 'antd';
import { CloseCircleFilled, InfoCircleOutlined } from '@ant-design/icons';
import PropTypes from 'prop-types';
import './CustomInput.css';


function CustomInput({
  label, placeholder, fieldName, isDisabled, onChange, style, initialValue, formRef, newOuterValue, hint, isRequired,
}) {
  const [value, setValue] = useState('');
  const [isValueChanged, setIsValueChanged] = useState(false);

  useEffect(() => {
    setValue(initialValue);
    if (formRef) {
      formRef.current.setFieldValue(fieldName, initialValue);
    }
  }, []);


  const onValueChange = (newValue) => {
    setIsValueChanged(true);
    if (onChange) {
      onChange(newValue);
    }
    setValue(newValue);
    if (formRef) {
      formRef.current.setFieldValue(fieldName, newValue);
    }
  };

  if (value !== '' || (!isValueChanged && newOuterValue !== '')) {
    return (
      <Form.Item name={fieldName} style={{ ...style }} initialValue={initialValue}>
        <div className="customInput-padding" style={{ backgroundColor: isDisabled ? '#cecece' : '#f8f8f8' }}>
          <div className="customInput-padding-hint">{isRequired ? `${label} *` : label}</div>
          <Input
            disabled={isDisabled}
            value={value || newOuterValue}
            autoFocus
            onChange={(e) => onValueChange(e.target.value)}
          />
          {!isDisabled && <div className="customInput-padding-close"><CloseCircleFilled onClick={() => onValueChange('')} style={{ color: '#bfbfbf' }} /></div>}
        </div>
      </Form.Item>
    );
  }
  return (
    <Form.Item name={fieldName} style={{ ...style }} initialValue={initialValue}>
      <div className="customInput">
        {hint && (
        <Tooltip title={hint}>
          <InfoCircleOutlined
            style={{
              color: 'rgba(0,0,0,.45)',
            }}
            className="customInput-hint"
          />
        </Tooltip>
        )}
        <Input
          value={value}
          placeholder={isRequired ? `${placeholder} *` : placeholder}
          onChange={(e) => onValueChange(e.target.value)}
          disabled={isDisabled}
        />
      </div>
    </Form.Item>
  );
}

CustomInput.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  fieldName: PropTypes.string,
  isDisabled: PropTypes.bool,
  onChange: PropTypes.func,
  style: PropTypes.shape(),
  initialValue: PropTypes.string,
  formRef: PropTypes.shape(),
  newOuterValue: PropTypes.string,
  hint: PropTypes.string,
  isRequired: PropTypes.bool,
};

CustomInput.defaultProps = {
  label: 'Поле',
  placeholder: 'Поле',
  fieldName: 'fieldName',
  isDisabled: false,
  onChange: null,
  style: {},
  initialValue: '',
  formRef: null,
  newOuterValue: '',
  hint: null,
  isRequired: false,
};

export default CustomInput;
