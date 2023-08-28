/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import weekDays from '../../../utils/weekDays';


function RoomModal({
  room, onCancelRoomInEdit, onSaveRoomInEdit, selectedLocation,
}) {
  const [isAuditorium, setIsAuditorium] = useState(false);

  useEffect(() => {
    setIsAuditorium(room.type !== 'room');
  }, []);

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
                <input className="typical-form__input switch-button-checkbox" type="checkbox" checked={isAuditorium} id="room-type" onChange={(e) => setIsAuditorium(e.target.checked)} />
                <div className="switch-button-label">
                  <div className="switch-button-label-span">Кабинет</div>
                </div>
              </div>
            </label>
            <label htmlFor="name" className="typical-form__label typical-form__label_50">
              <span>Название кабинета\зала</span>
              <input className="typical-form__input input-editable" type="text" defaultValue={room.name} id="room-name" />
            </label>
          </div>
          <label htmlFor="text" className="typical-form__label typical-form__label_margin">
            <span>Комментарий</span>
            <textarea className="typical-form__input" defaultValue={room.description} id="room-description" />
          </label>
          <div className="typical-form__2row">
            <label htmlFor="squa" className="typical-form__label typical-form__label_50">
              <span>
                Площадь (м
                <sup>2</sup>
                )
              </span>
              <input className="typical-form__input input-editable" type="number" defaultValue={room.area} id="room-area" min={0} />
            </label>
            <label htmlFor="email" className="typical-form__label typical-form__label_50">
              <span>Вместимость (чел)</span>
              <input className="typical-form__input input-editable" type="number" defaultValue={room.people} id="room-people" min={0} />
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
          <div className="typical-form__label typical-form__price">
            <span>{`Стоимость слотов${isAuditorium ? ' (кабинет)' : ''}`}</span>
            <div className="price-row">
              <div className="price-row__title">{`С ${selectedLocation.timeFrom} до 18:00`}</div>
              {weekDays.map((day) => {
                const roomCost = room.roomCosts.filter((r) => !r.isAuditoriumRoom).find((r) => r.time === '17:00' && r.weekDay === day.value);
                return (
                  <div className="price-row__item" key={day.value}>
                    <input type="hidden" defaultValue={roomCost?.id} id={`17:00-id-${day.value}`} />
                    <span>{day.label}</span>
                    <input
                      className="price-row__cell input-editable"
                      type="number"
                      min={0}
                      placeholder="руб\час"
                      defaultValue={roomCost?.cost}
                      id={`17:00-${day.value}`}
                    />
                  </div>
                );
              })}
            </div>
            <div className="price-row">
              <div className="price-row__title">{`С 18:00 до ${selectedLocation.timeTo} `}</div>
              {weekDays.map((day) => {
                const roomCost = room.roomCosts.filter((r) => !r.isAuditoriumRoom).find((r) => r.time === '18:00' && r.weekDay === day.value);
                return (
                  <div className="price-row__item" key={day.value}>
                    <input type="hidden" defaultValue={roomCost?.id} id={`18:00-id-${day.value}`} />
                    <span>{day.label}</span>
                    <input
                      className="price-row__cell input-editable"
                      type="number"
                      min={0}
                      placeholder="руб\час"
                      defaultValue={roomCost?.cost}
                      id={`18:00-${day.value}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
          {isAuditorium && (
            <div className="typical-form__label typical-form__price">
              <span>Стоимость слотов (Зал)</span>
              <div className="price-row">
                <div className="price-row__title">{`С ${selectedLocation.timeFrom} до 18:00`}</div>
                {weekDays.map((day) => {
                  const roomCost = room.roomCosts.filter((r) => r.isAuditoriumRoom).find((r) => r.time === '17:00' && r.weekDay === day.value);
                  return (
                    <div className="price-row__item" key={day.value}>
                      <input type="hidden" defaultValue={roomCost?.id} id={`17:00-id-isAuditoriumRoom-${day.value}`} />
                      <span>{day.label}</span>
                      <input
                        className="price-row__cell input-editable"
                        type="number"
                        min={0}
                        placeholder="руб\час"
                        defaultValue={roomCost?.cost}
                        id={`17:00-isAuditoriumRoom-${day.value}`}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="price-row">
                <div className="price-row__title">{`С 18:00 до ${selectedLocation.timeTo} `}</div>
                {weekDays.map((day) => {
                  const roomCost = room.roomCosts.filter((r) => r.isAuditoriumRoom).find((r) => r.time === '18:00' && r.weekDay === day.value);
                  return (
                    <div className="price-row__item" key={day.value}>
                      <input type="hidden" defaultValue={roomCost?.id} id={`18:00-id-isAuditoriumRoom-${day.value}`} />
                      <span>{day.label}</span>
                      <input
                        className="price-row__cell input-editable"
                        type="number"
                        min={0}
                        placeholder="руб\час"
                        defaultValue={roomCost?.cost}
                        id={`18:00-isAuditoriumRoom-${day.value}`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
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
  selectedLocation: PropTypes.shape().isRequired,
};


export default RoomModal;
