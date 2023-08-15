/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */

import React from 'react';
import PropTypes from 'prop-types';


function Notification({
  isError, isSuccess, handleClose, errorMessage,
}) {
  return (
    <>
      {isError && (
      <>
        <div className="shadow active" />
        <div className="modal-create-user modal-common jsdata__top-up-account show-block">
          <div className="modal-mobile">
            <div className="modal-common__header">
              <h2>Оповещение</h2>
              <button className="action-close btn__close" onClick={() => handleClose(false)} />
            </div>
            <div className="typical-form__note">
              <p>
                <strong>{errorMessage || 'Ошибка'}</strong>
              </p>
            </div>
            <div className="modal-btns">
              <button className="action-close btn btn_yes btn_rounded" onClick={() => handleClose(false)}>Закрыть</button>
            </div>
          </div>
        </div>
      </>
      )}
      {isSuccess && (
      <>
        <div className="shadow active" />
        <div className="modal-create-user modal-common jsdata__top-up-account show-block">
          <div className="modal-mobile">
            <div className="modal-common__header">
              <h2>Оповещение</h2>
              <button className="action-close btn__close" onClick={() => handleClose(false)} />
            </div>
            <div className="typical-form__note">
              <p>
                <strong>Успех!</strong>
              </p>
            </div>
            <div className="modal-btns">
              <button className="action-close btn btn_yes btn_rounded" onClick={() => handleClose(false)}>Закрыть</button>
            </div>
          </div>
        </div>
      </>
      )}
    </>
  );
}

Notification.propTypes = {
  isSuccess: PropTypes.bool,
  isError: PropTypes.bool,
  handleClose: PropTypes.func.isRequired,
  errorMessage: PropTypes.string,
};

Notification.defaultProps = {
  isSuccess: false,
  isError: false,
  errorMessage: 'Ошибка!',
};

export default Notification;

