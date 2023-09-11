/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';
import Logs from '../../../components/Logs/Logs';


function UserLogsModal({
  user, onCancelUserLogs,
}) {
  return (
    <>
      <div className="shadow active" />
      <div className="modal-edit-user modal-common show-block" style={{ minWidth: '80vw', maxWidth: '80vw' }}>
        <div className="modal-mobile">
          <div className="modal-common__header">
            <h2>Логи пользователя</h2>
            <button className="action-close btn__close" onClick={onCancelUserLogs} />
          </div>
          <Logs user={user} />
          <div className="modal-btns">
            <button className="action-close btn btn_no btn_rounded" onClick={onCancelUserLogs}>Отменить</button>
          </div>
        </div>
      </div>
    </>
  );
}

UserLogsModal.propTypes = {
  user: PropTypes.shape().isRequired,
  onCancelUserLogs: PropTypes.func.isRequired,
};

export default UserLogsModal;
