/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect, useState } from 'react';
import { Select, Form } from 'antd';
import PropTypes from 'prop-types';
import './CustomSelect.css';
import CustomButton from '../CustomButton/CustomButton';


let timeout;
function CustomSelect({
  label, placeholder, options, fieldName, isDisabled, mode, initialValue, style, onChange, isShowCustomDropdown, onCustomDropdownClick,
  searchFunction,
}) {
  const [value, setValue] = useState(null);
  const [innerOptions, setInnerOptions] = useState([]);

  useEffect(() => {
    setValue(initialValue || undefined);
    setInnerOptions(options);
  }, []);

  const onChangeValue = (e) => {
    setValue(e);
    onChange(e);
  };

  const handleSearch = (e) => {
    if (searchFunction) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      const request = () => {
        searchFunction({ searchText: e })
          .then((res) => {
            const data = res.data.map((item) => ({
              value: item.id,
              label: item.value,
            }));
            setInnerOptions(data);
          });
      };
      if (e) {
        timeout = setTimeout(request, 1000);
      } else {
        setInnerOptions([]);
      }
    }
  };

  return (
    <div className="customSelect" style={{ ...style }}>
      {value && value.length !== 0 && <div className="customSelect-hint">{label}</div>}
      <Form.Item name={fieldName} initialValue={initialValue || undefined} style={{ width: '100%' }}>
        <Select
          value={value}
          disabled={isDisabled}
          placeholder={placeholder}
          onChange={onChangeValue}
          options={innerOptions}
          allowClear
          mode={mode}
          showSearch
          showArrow={!searchFunction}
          maxTagCount="responsive"
          optionFilterProp="children"
          onSearch={handleSearch}
          notFoundContent={null}
          className={value && value.length !== 0 && 'customSelect-has-value'}
          filterOption={searchFunction ? false : (input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
          dropdownRender={(menu) => (
            <>
              {menu}
              {isShowCustomDropdown && <CustomButton text="Добавить" type="default" onClick={onCustomDropdownClick} disabled={isDisabled} />}
            </>
          )}
        />
      </Form.Item>

    </div>
  );
}

CustomSelect.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  options: PropTypes.arrayOf(PropTypes.shape()),
  fieldName: PropTypes.string,
  isDisabled: PropTypes.bool,
  mode: PropTypes.string,
  initialValue: PropTypes.string,
  style: PropTypes.shape(),
  onChange: PropTypes.func,
  isShowCustomDropdown: PropTypes.bool,
  onCustomDropdownClick: PropTypes.func,
  searchFunction: PropTypes.func,
};

CustomSelect.defaultProps = {
  label: 'Поле',
  placeholder: 'Поле',
  options: [],
  fieldName: 'fieldName',
  isDisabled: false,
  mode: '-',
  initialValue: undefined,
  style: {},
  onChange: () => {},
  isShowCustomDropdown: false,
  onCustomDropdownClick: () => {},
  searchFunction: null,
};

export default CustomSelect;
