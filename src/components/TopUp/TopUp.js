/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState, useEffect, useRef } from 'react';
import Cookies from 'universal-cookie';
import PropTypes from 'prop-types';
import Select from 'react-select';
import { orderBy } from 'lodash';
import { editBalanceChange, getLocations, getUsers } from '../../utils/http';


const cookies = new Cookies();
function TopUp({ onClose, onSave, userId }) {
  const [isLoading, setIsLoading] = useState(true);
  const [locations, setLocations] = useState([]);
  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [isSearchLoading, setIsSearchLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const selectRef = useRef(null);

  useEffect(() => {
    Promise.all([getLocations()])
      .then((res) => {
        setLocations(res[0].data);
        setIsLoading(false);
      });
  }, []);

  const fetchData = () => {
    setIsSearchLoading(true);
    getUsers({ isActive: true, pageSize: 30, searchText })
      .then((res) => {
        setIsSearchLoading(false);
        setUsers(res.data);
        selectRef.current.focus();
      });
  };

  useEffect(() => {
    if (searchText !== '') {
      const delayDebounceFn = setTimeout(() => {
        fetchData();
      }, 2000);

      return () => clearTimeout(delayDebounceFn);
    }
    return null;
  }, [searchText]);

  const onSaveModal = () => {
    const user_id = userId || selectedUser;
    const location_id = document.getElementById('topUp-location')?.value || null;
    const sum = document.getElementById('topUp-sum')?.value || null;

    if (!sum || !user_id) {
      onClose();
      return;
    }

    const obj = {
      token: cookies.get('token'),
      user_id,
      location_id,
      sum,
    };

    setIsLoading(true);
    editBalanceChange(obj)
      .then(() => {
        setIsLoading(false);
        onClose();
        onSave(obj);
      });
  };

  return (
    <>
      <div className="shadow active" />
      <div className="modal-create-user modal-common jsdata__top-up-account show-block">
        <div className="modal-mobile">
          <div className="modal-common__header">
            <h2>Пополнить счет</h2>
            <button className="action-close btn__close" onClick={onClose} />
          </div>
          <form className="typical-form">
            {!userId && (
            <label htmlFor="fio" className="typical-form__label typical-form__label_long">
              <Select
                ref={selectRef}
                styles={{
                  control: (baseStyles) => ({
                    ...baseStyles,
                    borderRadius: '8px',
                    padding: '10px 24px 10px 8px',
                    fontWeight: '500',
                  }),
                  dropdownIndicator: () => ({ display: 'none' }),
                  indicatorsContainer: () => ({ display: 'none' }),
                }}
                defaultValue={null}
                isDisabled={isSearchLoading}
                isLoading={isSearchLoading}
                isSearchable
                placeholder="фио клиента"
                onChange={(e) => setSelectedUser(e.value)}
                name="color"
                openMenuOnFocus
                onInputChange={(e) => setSearchText(e)}
                options={orderBy(users, ['fullName']).map((u) => ({ label: u.fullName, value: u.id }))}
              />
            </label>
            )}
            <label htmlFor="sum" className="typical-form__label typical-form__label_long">
              <input className="typical-form__input input-editable" name="sum" type="number" placeholder="Введите сумму" disabled={isLoading} id="topUp-sum" min={0} onWheel={(e) => e.target.blur()} />
            </label>
            <label htmlFor="location" className="typical-form__label typical-form__label_long">
              <select name="user" className="typical-form__input input-editable" id="topUp-location" disabled={isLoading}>
                {locations.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </label>
          </form>
          <div className="modal-btns">
            <button className="action-close btn btn_yes btn_rounded" onClick={onSaveModal}>Пополнить</button>
            <button className="action-close btn btn_no btn_rounded" onClick={onClose}>Отменить</button>
          </div>
        </div>
      </div>
    </>
  );
}


TopUp.propTypes = {
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  userId: PropTypes.string,
};

TopUp.defaultProps = {
  userId: null,
};

export default TopUp;
