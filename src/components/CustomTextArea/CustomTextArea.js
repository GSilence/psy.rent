/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useState, useEffect } from 'react';
import { Input, Form } from 'antd';
import { CloseCircleFilled } from '@ant-design/icons';
import PropTypes from 'prop-types';
import './CustomTextArea.css';


const { TextArea } = Input;
function CustomTextArea({
  label, placeholder, fieldName, isDisabled, onChange, style, initialValue, formRef, showCount, maxLength,
}) {
  const [value, setValue] = useState('');

  useEffect(() => {
    setValue(initialValue);
    if (formRef) {
      formRef.current.setFieldValue(fieldName, initialValue);
    }
  }, []);


  const onValueChange = (newValue) => {
    if (onChange) {
      onChange(newValue);
    }
    setValue(newValue);
    if (formRef) {
      formRef.current.setFieldValue(fieldName, newValue);
    }
  };

  if (value !== '') {
    return (
      <Form.Item name={fieldName} style={{ ...style }} initialValue={initialValue}>
        <div className="customTextArea-padding" style={{ backgroundColor: isDisabled ? '#cecece' : '#f8f8f8' }}>
          <div className="customTextArea-padding-hint">{label}</div>
          <TextArea
            disabled={isDisabled}
            value={value}
            autoFocus
            autoSize
            placeholder={placeholder}
            rows={3}
            onChange={(e) => onValueChange(e.target.value)}
            showCount={showCount}
            maxLength={maxLength}
          />
          {!isDisabled && <div className="customTextArea-padding-close"><CloseCircleFilled onClick={() => onValueChange('')} style={{ color: '#bfbfbf' }} /></div>}
        </div>
      </Form.Item>
    );
  }
  return (
    <Form.Item name={fieldName} style={{ ...style }} initialValue={initialValue}>
      <div className="customTextArea">
        <TextArea
          value={value}
          placeholder={placeholder}
          onChange={(e) => onValueChange(e.target.value)}
          disabled={isDisabled}
          rows={3}
          showCount={showCount}
          maxLength={maxLength}
        />
      </div>
    </Form.Item>
  );
}

CustomTextArea.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  fieldName: PropTypes.string,
  isDisabled: PropTypes.bool,
  onChange: PropTypes.func,
  style: PropTypes.shape(),
  initialValue: PropTypes.string,
  formRef: PropTypes.shape(),
  showCount: PropTypes.bool,
  maxLength: PropTypes.number,
};

CustomTextArea.defaultProps = {
  label: 'Поле',
  placeholder: 'Поле',
  fieldName: 'fieldName',
  isDisabled: false,
  onChange: null,
  style: {},
  initialValue: '',
  formRef: null,
  showCount: false,
  maxLength: 99999999,
};

export default CustomTextArea;
