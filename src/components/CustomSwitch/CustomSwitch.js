/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import { Form, Switch } from 'antd';
import PropTypes from 'prop-types';
import './CustomSwitch.css';


function CustomSwitch({
  label, fieldName, isDisabled, initialValue,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
      <Form.Item name={fieldName} style={{ marginBottom: '0px' }} initialValue={initialValue}>
        <Switch defaultChecked={initialValue} disabled={isDisabled} />
      </Form.Item>
      <div style={{ marginLeft: '5px' }}>{label}</div>
    </div>
  );
}

CustomSwitch.propTypes = {
  label: PropTypes.string,
  fieldName: PropTypes.string,
  isDisabled: PropTypes.bool,
  initialValue: PropTypes.bool,
};

CustomSwitch.defaultProps = {
  label: 'Поле',
  fieldName: 'fieldName',
  isDisabled: false,
  initialValue: undefined,
};

export default CustomSwitch;
