/* eslint-disable react/button-has-type */
/* eslint-disable no-undef */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';


function RoomModal({
  room, onCloseRoomModal,
}) {
  console.log(room, 'ro');
  return (
    <>
      <div className="shadow active" />
      <div className="modal-order modal-common show-block">
        <div className="modal-mobile">
          <div>
            <div className="modal-common__header">
              <h2>О помещении</h2>
              <button className="action-close btn__close" onClick={onCloseRoomModal} />
            </div>

            <div className="modal-btns">
              <button className="action-close btn btn_no btn_rounded" onClick={onCloseRoomModal}>Закрыть</button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

RoomModal.propTypes = {
  room: PropTypes.shape().isRequired,
  onCloseRoomModal: PropTypes.func.isRequired,
};

export default RoomModal;
