/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect, useState } from 'react';
import { DatePicker, Form } from 'antd';
import PropTypes from 'prop-types';
import './CustomDatePicker.css';


function CustomDatePicker({
  label, fieldName, isDisabled, initialValue, placeholder, style, isRequired,
}) {
  const [value, setValue] = useState(null);

  useEffect(() => {
    setValue(initialValue || undefined);
  }, []);

  return (
    <div className="customDatePicker" style={{ ...style }}>
      {value && value.length !== 0 && <div className="customDatePicker-hint">{isRequired ? `${label} *` : label}</div>}
      <Form.Item name={fieldName} initialValue={initialValue || undefined} style={{ width: '100%' }}>
        <DatePicker
          value={value}
          disabled={isDisabled}
          placeholder={isRequired ? `${placeholder} *` : placeholder}
          onChange={(e) => setValue(e)}
          className={value && 'customDatePicker-padding'}
        />
      </Form.Item>
    </div>
  );
}

CustomDatePicker.propTypes = {
  label: PropTypes.string,
  fieldName: PropTypes.string,
  isDisabled: PropTypes.bool,
  initialValue: PropTypes.string,
  placeholder: PropTypes.string,
  style: PropTypes.shape(),
  isRequired: PropTypes.bool,
};

CustomDatePicker.defaultProps = {
  label: 'Дата',
  placeholder: 'Дата',
  fieldName: 'date',
  isDisabled: false,
  initialValue: undefined,
  style: {},
  isRequired: false,
};

export default CustomDatePicker;
