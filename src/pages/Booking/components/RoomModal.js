/* eslint-disable react/button-has-type */
/* eslint-disable no-undef */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import Slides from './Slides';
import weekDays from '../../../utils/weekDays';


function RoomModal({
  room, onCloseRoomModal, selectedLocation,
}) {
  const [isAuditorium, setIsAuditorium] = useState(false);

  useEffect(() => {
    setIsAuditorium(room.type !== 'room');
  }, []);

  return (
    <>
      <div className="shadow active" />
      <div className="modal-order modal-common show-block">
        <div className="modal-mobile">
          <div>
            <div className="modal-common__header">
              <h2>{room.name}</h2>
              <button className="action-close btn__close" onClick={onCloseRoomModal} />
            </div>

            <Slides photos={room.photos} />

            <label htmlFor="text" className="typical-form__label typical-form__label_margin">
              <span>Комментарий</span>
              <textarea className="typical-form__input" defaultValue={room.description} id="room-description" disabled />
            </label>

            <div className="typical-form__2row">
              <label htmlFor="squa" className="typical-form__label typical-form__label_50">
                <span>
                  Площадь (м
                  <sup>2</sup>
                  )
                </span>
                <input className="typical-form__input" type="number" defaultValue={room.area} id="room-area" min={0} disabled />
              </label>
              <label htmlFor="email" className="typical-form__label typical-form__label_50">
                <span>Вместимость (чел)</span>
                <input className="typical-form__input" type="number" defaultValue={room.people} id="room-people" min={0} disabled />
              </label>
            </div>

            <div className="typical-form__label typical-form__price">
              <span>Стоимость слотов (Кабинет)</span>
              <div className="price-row">
                <div className="price-row__title">{`С ${selectedLocation.timeFrom} до 17:00`}</div>
                {weekDays.map((day) => {
                  const roomCost = room.roomCosts.filter((r) => !r.isAuditoriumRoom).find((r) => r.time === '17:00' && r.weekDay === day.value);
                  return (
                    <div className="price-row__item" key={day.value}>
                      <input type="hidden" defaultValue={roomCost?.id} id={`17:00-id-${day.value}`} />
                      <span>{day.label}</span>
                      <input
                        className="price-row__cell"
                        type="number"
                        min={0}
                        placeholder="руб\час"
                        defaultValue={roomCost?.cost}
                        id={`17:00-${day.value}`}
                        disabled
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
                        className="price-row__cell"
                        type="number"
                        min={0}
                        placeholder="руб\час"
                        defaultValue={roomCost?.cost}
                        disabled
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
                <div className="price-row__title">{`С ${selectedLocation.timeFrom} до 17:00`}</div>
                {weekDays.map((day) => {
                  const roomCost = room.roomCosts.filter((r) => r.isAuditoriumRoom).find((r) => r.time === '17:00' && r.weekDay === day.value);
                  return (
                    <div className="price-row__item" key={day.value}>
                      <input type="hidden" defaultValue={roomCost?.id} id={`17:00-id-isAuditoriumRoom-${day.value}`} />
                      <span>{day.label}</span>
                      <input
                        className="price-row__cell"
                        type="number"
                        min={0}
                        placeholder="руб\час"
                        defaultValue={roomCost?.cost}
                        disabled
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
                        className="price-row__cell"
                        type="number"
                        min={0}
                        placeholder="руб\час"
                        defaultValue={roomCost?.cost}
                        disabled
                        id={`18:00-isAuditoriumRoom-${day.value}`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
            )}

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
  selectedLocation: PropTypes.shape().isRequired,
};

export default RoomModal;
