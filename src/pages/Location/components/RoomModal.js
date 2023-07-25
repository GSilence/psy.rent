/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';


function RoomModal({
  room, onCancelRoomInEdit, onSaveRoomInEdit,
}) {
  return (
    <>
      <div className="shadow active" />
      <div className="jsdata__edit-cabinet modal-common modal__edit-cabinet show-block">
        <div className="modal-mobile">
          <div className="modal-common__header">
            <h2>Редактирование помещения</h2>
            <button className="action-close btn__close" onClick={onCancelRoomInEdit} />
          </div>
          <div className="typical-form__2row">
            <label className="typical-form__label typical-form__label_50">
              <span>Вид помещения</span>
              <div className="switch-button switch-button__switch-space">
                <input className="typical-form__input switch-button-checkbox" type="checkbox" defaultChecked={room.type !== 'room'} id="room-type" />
                <div className="switch-button-label">
                  <div className="switch-button-label-span">Кабинет</div>
                </div>
              </div>
            </label>
            <label htmlFor="phone" className="typical-form__label typical-form__label_50">
              <span>Название кабинета\зала</span>
              <input className="typical-form__input input-editable" type="text" defaultValue={room.name} id="room-name" />
            </label>
          </div>
          <label htmlFor="phone" className="typical-form__label">
            <span>Комментарий</span>
            <textarea className="typical-form__input" defaultValue={room.description} id="room-description" />
          </label>
          <div className="typical-form__2row">
            <label htmlFor="phone" className="typical-form__label typical-form__label_50">
              <span>
                Площадь (м
                <sup>2</sup>
                )
              </span>
              <input className="typical-form__input input-editable" type="number" defaultValue={room.area} id="room-area" />
            </label>
            <label htmlFor="email" className="typical-form__label typical-form__label_50">
              <span>Вместимость (чел)</span>
              <input className="typical-form__input input-editable" type="number" defaultValue={room.people} id="room-people" />
            </label>
            <label htmlFor="email" className="typical-form__label typical-form__label_50">
              <span>Порядковый номер в выдаче</span>
              <input className="typical-form__input input-editable" type="text" defaultValue={room.orderIndex} id="room-orderIndex" />
            </label>
            <label className="typical-form__label typical-form__label_50">
              <span>Состояние</span>
              <div className="switch-button switch-button__switch-deactive">
                <input className="typical-form__input switch-button-checkbox" type="checkbox" defaultChecked={room.status !== 'active'} id="room-status" />
                <div className="switch-button-label">
                  <div className="switch-button-label-span">Активировать</div>
                </div>
              </div>
            </label>
          </div>
          <div className="yes-no">
            <button className="action-close btn btn_yes btn_rounded" onClick={onSaveRoomInEdit}>Сохранить</button>
            <button className="action-close btn btn_no btn_rounded" onClick={onCancelRoomInEdit}>Отменить</button>
          </div>
        </div>
      </div>
    </>
  );
}

RoomModal.propTypes = {
  room: PropTypes.shape().isRequired,
  onCancelRoomInEdit: PropTypes.func.isRequired,
  onSaveRoomInEdit: PropTypes.func.isRequired,
};


export default RoomModal;
