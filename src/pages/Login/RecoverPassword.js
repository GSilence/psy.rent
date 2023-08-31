/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import PropTypes from 'prop-types';


function RecoverPassword({ onClose, onSave }) {
  return (
    <>
      <div className="shadow active" />
      <div className="modal-create-user modal-common jsdata__top-up-account show-block">
        <div className="modal-mobile">
          <div className="modal-common__header">
            <h2>Восстановить пароль</h2>
            <button className="action-close btn__close" onClick={onClose} />
          </div>
          <form className="typical-form">
            <label htmlFor="sum" className="typical-form__label typical-form__label_long">
              <input className="typical-form__input input-editable" name="email" placeholder="email" id="recover-email" />
            </label>
          </form>
          <div className="modal-btns">
            <button className="action-close btn btn_yes btn_rounded" onClick={onSave}>Запросить восстановление</button>
            <button className="action-close btn btn_no btn_rounded" onClick={onClose}>Отменить</button>
          </div>
        </div>
      </div>
    </>
  );
}


RecoverPassword.propTypes = {
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};

export default RecoverPassword;
