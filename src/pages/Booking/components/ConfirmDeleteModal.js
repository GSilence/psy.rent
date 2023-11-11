/* eslint-disable react/button-has-type */
import React from 'react';
import PropTypes from 'prop-types';


function ConfirmDeleteModal({ onConfirm, onCancel }) {
  return (
    <>
      <div className="shadow active" />
      <div className="modal-order modal-common show-block">
        <div className="modal-mobile">
          <div>
            <div className="modal-common__header">
              <h2>Отмена бронирования</h2>
            </div>

            <div>Нажимая кнопку отмена вы подтверждаете что ознакомились с правилами отмены</div>

            <div className="modal-btns">
              <button className="action-close btn btn_yes btn_rounded" onClick={onConfirm}>Подтвердить</button>
              <button className="action-close btn btn_no btn_rounded" onClick={onCancel}>Закрыть</button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

ConfirmDeleteModal.propTypes = {
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default ConfirmDeleteModal;
