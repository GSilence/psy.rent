/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable no-nested-ternary */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import {
  getWeeklyBookings,
} from '../../../utils/http';
import Loader from '../../../components/Loader/Loader';


function BookingAlternativesModal({
  onCloseAlternativesModal, onSaveAlternativesModal, bookingsToSave, selectedLocation,
}) {
  const [displayData, setDisplayData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getWeeklyBookings({
      dateStringArray: bookingsToSave.busy.map((b) => b.dateString).join(','), pageSize: 60,
    })
      .then((res) => {
        const result = bookingsToSave.busy.map((b) => {
          const thisBookingRoom = selectedLocation.rooms.find((r) => r.id === b.room_id);
          const busyRooms = [];
          const busy = res.data.filter((r) => r.dateString === b.dateString && r.time === b.time);
          busy.forEach((busyRoom) => {
            busyRooms.push(busyRoom.room.id);
            if (thisBookingRoom.linkedRoomId && b.type === 'group' && busyRoom.room.linkedRoomId) {
              busyRooms.push(busyRoom.room.linkedRoomId);
            }
          });
          const emptyRooms = selectedLocation.rooms.filter((r) => !busyRooms.includes(r.id) && ((r.type === 'auditorium' && b.type === 'group' && !(r.linkedRoomId && !r.isMain)) || (r.type === 'room' && b.type !== 'group')));
          return { ...b, emptyRooms };
        });
        setDisplayData(result);
        setIsLoading(false);
      });
  }, []);

  const onSaveModal = () => {
    const resultArray = [...bookingsToSave.empty];
    bookingsToSave.busy.forEach((busy) => {
      const roomField = `bookingAlternativesModal-room-${busy.newBooking_id || busy.editBooking_id}`;
      const costField = `bookingAlternativesModal-cost-${busy.newBooking_id || busy.editBooking_id}`;
      const changeField = `bookingAlternativesModal-isChange-${busy.newBooking_id || busy.editBooking_id}`;
      const isChange = document.getElementById(changeField)?.checked;
      const selectedRoomId = document.getElementById(roomField)?.value || null;
      const cost = document.getElementById(costField)?.value || null;
      if (selectedRoomId && isChange) {
        resultArray.push({ ...busy, room_id: selectedRoomId, cost });
      }
    });
    onSaveAlternativesModal(resultArray);
  };

  const onChangeCost = (newCost, id) => {
    setDisplayData(displayData.map((d) => ((d.newBooking_id === id || d.editBooking_id === id) ? { ...d, cost: newCost } : d)));
  };

  const onChangeRoom = (roomId, id) => {
    setDisplayData(displayData.map((d) => {
      if (d.newBooking_id === id || d.editBooking_id === id) {
        const weekDay = dayjs(d.date).day().toString();
        const room = selectedLocation.rooms.find((r) => r.id === roomId);
        const defaultCost = room.roomCosts.filter((r) => r.isAuditoriumRoom === (d.type === 'group')).find((r) => (d.time <= 17 ? r.time === '17:00' : r.time === '18:00') && r.weekDay === weekDay)?.cost;
        return { ...d, cost: defaultCost };
      }
      return d;
    }));
  };

  const isAllNoAlternatives = displayData.filter((d) => d.emptyRooms.length !== 0).length === 0;

  return (
    <>
      <div className="shadow active" />
      <div className="modal-create-user modal-common jsdata__top-up-account show-block">
        {isLoading && <Loader />}
        <div className="modal-mobile">
          <div className="modal-common__header">
            <h2>Оповещение</h2>
            <button className="action-close btn__close" onClick={onCloseAlternativesModal} />
          </div>
          <form className="typical-form" style={{ flexDirection: 'column' }}>
            <div className="typical-form__note">
              <p>
                <strong>Внимание!</strong>
                {' '}
                Доступны не все слоты для выбранного помещения
              </p>
            </div>
            <div className="typical-form__3row typical-form__3row_title">
              <label htmlFor="blockedslots" className="typical-form__label typical-form__label_3long">
                <span>Занятые слоты</span>
              </label>
              <label htmlFor="alternateslots" className="typical-form__label typical-form__label_3half">
                <span>Альтернативы</span>
              </label>
              <label htmlFor="alternateslots" className="typical-form__label typical-form__label_3half">
                <span>Стоимость</span>
              </label>
              <label htmlFor="switchslots" className="typical-form__label typical-form__label_3long">
                <span>Изменить?</span>
              </label>
            </div>
            {displayData.map((bo) => {
              const id = bo.newBooking_id || bo.editBooking_id;
              return (
                <div className="typical-form__3row" key={bo.dateString}>
                  <label htmlFor="blockedslots" className="typical-form__label typical-form__label_3long">
                    <div className="typical-form__label label-text">
                      <div className="label-text__title">{bo.dateString}</div>
                    </div>
                  </label>
                  {bo.emptyRooms.length > 0 && (
                  <label htmlFor="alternateslots" className="typical-form__label typical-form__label_3half">
                    <select className="typical-form__input input-editable" id={`bookingAlternativesModal-room-${id}`} onChange={(e) => onChangeRoom(e.target.value, id)}>
                      {bo.emptyRooms.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                    </select>
                  </label>
                  )}
                  {bo.emptyRooms.length > 0 && (
                  <label htmlFor="alternateslots" className="typical-form__label typical-form__label_3half">
                    <input
                      className="typical-form__input input-editable"
                      name="cost"
                      type="number"
                      id={`bookingAlternativesModal-cost-${id}`}
                      value={bo.cost}
                      onChange={(e) => onChangeCost(e.target.value, id)}
                    />
                  </label>
                  )}
                  {bo.emptyRooms.length > 0 && (
                  <label htmlFor="switchslots" className="typical-form__label typical-form__label_3long">
                    <div className="switch-button switch-button__change">
                      <input className="typical-form__input switch-button-checkbox" type="checkbox" id={`bookingAlternativesModal-isChange-${id}`} />
                      <div className="switch-button-label">
                        <div className="switch-button-label-span">Нет</div>
                      </div>
                    </div>
                  </label>
                  )}
                  {bo.emptyRooms.length === 0 && (
                  <label htmlFor="alternateslots" className="typical-form__label typical-form__label_3half no-slots">
                    Нет доступных помещений
                  </label>
                  )}
                </div>
              );
            })}
          </form>
          <div className="modal-btns">
            <button className="action-close btn btn_yes btn_rounded" onClick={onSaveModal}>{isAllNoAlternatives ? 'Все равно принять' : 'Подтвердить'}</button>
            <button className="action-close link-close" onClick={onCloseAlternativesModal}>Отменить</button>
          </div>
        </div>
      </div>
    </>
  );
}


BookingAlternativesModal.propTypes = {
  bookingsToSave: PropTypes.shape().isRequired,
  onCloseAlternativesModal: PropTypes.func.isRequired,
  onSaveAlternativesModal: PropTypes.func.isRequired,
  selectedLocation: PropTypes.shape().isRequired,
};

export default BookingAlternativesModal;
