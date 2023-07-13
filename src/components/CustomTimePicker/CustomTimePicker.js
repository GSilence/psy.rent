/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect, useState } from 'react';
import { TimePicker, Form } from 'antd';
import PropTypes from 'prop-types';
import './CustomTimePicker.css';


function CustomTimePicker({
  label, fieldName, isDisabled, initialValue, placeholder, style,
}) {
  const [value, setValue] = useState(null);

  useEffect(() => {
    setValue(initialValue || undefined);
  }, []);

  return (
    <div className="customTimePicker" style={{ ...style }}>
      {value && value.length !== 0 && <div className="customTimePicker-hint">{label}</div>}
      <Form.Item name={fieldName} initialValue={initialValue || undefined} style={{ width: '100%' }}>
        <TimePicker
          value={value}
          disabled={isDisabled}
          placeholder={placeholder}
          onChange={(e) => setValue(e)}
          className={value && 'customTimePicker-padding'}
          secondStep={60}
        />
      </Form.Item>
    </div>
  );
}

CustomTimePicker.propTypes = {
  label: PropTypes.string,
  fieldName: PropTypes.string,
  isDisabled: PropTypes.bool,
  initialValue: PropTypes.string,
  placeholder: PropTypes.string,
  style: PropTypes.shape(),
};

CustomTimePicker.defaultProps = {
  label: 'Время',
  placeholder: 'Время',
  fieldName: 'time',
  isDisabled: false,
  initialValue: undefined,
  style: {},
};

export default CustomTimePicker;
