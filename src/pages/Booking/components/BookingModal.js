/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable prefer-destructuring */
/* eslint-disable no-nested-ternary */
/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useState, useRef } from 'react';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import Select from 'react-select';
import { orderBy } from 'lodash';
import { getWeeklyBookings, getUsers } from '../../../utils/http';
import getRole from '../../../utils/getRole';
import customLocationsLogicIds from '../../../utils/customLocationsLogicIds';
import ConfirmDeleteModal from './ConfirmDeleteModal';
import customLocationCosts from './customLocationCosts';


function BookingModal({
  booking, onSaveBooking, onCancelBooking, rooms, locationTimeOptions, onDeleteBooking, getEmptySlots, onBookReserve, selectedLocation,
  showRules,
}) {
  const [isClient, setIsClient] = useState(true);
  const [isWeekly, setIsWeekly] = useState(false);
  const [dateEnd, setDateEnd] = useState(null);
  const [bookingRoomId, setBookingRoomId] = useState(null);
  const [bookingDate, setBookingDate] = useState(null);
  const [futureBookings, setFutureBookings] = useState([]);
  const [isMoveAll, setIsMoveAll] = useState(false);
  const [costs, setCosts] = useState([]);
  const [isRoom, setIsRoom] = useState(true);
  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [isSearchLoading, setIsSearchLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedUserRole, setSelectedUserRole] = useState(null);
  const selectRef = useRef(null);
  const [isShowConfirmDelete, setIsShowConfirmDelete] = useState(false);
  const [customTrainerPriceArray, setCustomTrainerPriceArray] = useState([]);

  const getCustomTrainerPrices = (isAuditorium, newTime, newRoomId) => {
    const customTrainerPrice = [];
    const customTrainerPriceObj = customLocationCosts.find((p) => p.locationId === selectedLocation.id);
    if (customTrainerPriceObj) {
      booking.selectedDaysAndRooms.forEach((b) => {
        const newRoomType = rooms.find((r) => r.id === newRoomId)?.type;
        let isAudit = isAuditorium;
        if (isAuditorium === null || isAuditorium === undefined) {
          isAudit = b.room.type === 'auditorium';
        }
        if (newRoomType) {
          isAudit = newRoomType === 'auditorium';
        }
        const before18 = Number((newTime || b.time).split(':')[0]) <= 17;
        let cost = 0;
        if (isAudit) {
          cost = before18 ? customTrainerPriceObj.auditoriumCostBefore18 : customTrainerPriceObj.auditoriumCostAfter18;
        }
        if (!isAudit) {
          cost = before18 ? customTrainerPriceObj.roomCostBefore18 : customTrainerPriceObj.roomCostAfter18;
        }
        customTrainerPrice.push({ id: b.id, cost });
      });
    }
    return customTrainerPrice;
  };

  useEffect(async () => {
    setIsClient(getRole()?.value === 'client' || getRole()?.value === 'trainer');
    setBookingRoomId(booking.selectedDaysAndRooms[0].room.id);

    if (booking.selectedDaysAndRooms[0].user?.id) {
      setSelectedUserRole(booking.selectedDaysAndRooms[0].user?.role);
      setSelectedUser(booking.selectedDaysAndRooms[0].user?.id);
    }

    let isAuditorium = booking.selectedDaysAndRooms.length === 1 ? booking.selectedDaysAndRooms[0].room.type !== 'room' : booking.isAllAuditorium;
    if (customLocationsLogicIds.includes(selectedLocation.id) && isClient) {
      isAuditorium = false;
    }
    const weekDay = booking.date.day().toString();
    const newCosts = [];
    booking.selectedDaysAndRooms.forEach((b) => {
      const setCost = b.cost
      || b.room?.roomCosts.filter((r) => r.isAuditoriumRoom === isAuditorium)
        .find((r) => (Number(b.time.split(':')[0]) <= 17 ? r.time === '17:00' : r.time === '18:00') && (r.weekDay === weekDay || (r.weekDay === '6' && weekDay === '0')))?.cost;
      newCosts.push({ id: b.id, cost: setCost });
    });
    setCosts(newCosts);
    if (getRole()?.value === 'trainer') {
      setCustomTrainerPriceArray(getCustomTrainerPrices());
    }

    const weekly = booking.isEdit && booking.selectedDaysAndRooms[0].dateEnd;
    setIsWeekly(weekly);
    setDateEnd(booking.isEdit && booking.selectedDaysAndRooms[0].dateEnd ? booking.selectedDaysAndRooms[0].dateEnd.format('YYYY-MM-DD') : null);
    if (weekly) {
      const res = await getWeeklyBookings({ parentBooking: booking.selectedDaysAndRooms[0].parentBooking, pageSize: 30 });
      setFutureBookings(res.data);
    }
    setIsRoom(!isAuditorium);
    setBookingDate(booking.dateString);
  }, []);

  const onChangeType = (isChecked) => {
    setIsWeekly(isChecked);
    setDateEnd(null);
  };

  const onChangeMove = (isChecked) => {
    setIsMoveAll(isChecked);
  };

  const onDateEnd = (date) => {
    const dateStringArray = [];
    let dateStartCalc = booking.date.startOf('d');
    const dateEndCalc = dayjs(date).startOf('d');
    let safeCount = 0;
    while (dateEndCalc.diff(dateStartCalc, 'd') >= 0 && safeCount < 100) {
      dateStringArray.push({ dateString: dateStartCalc.format('YYYY-MM-DD') });
      dateStartCalc = dateStartCalc.add(7, 'd');
      safeCount += 1;
    }
    setFutureBookings(dateStringArray);
    setDateEnd(date);
  };

  const onChangeRoom = (roomId) => {
    setBookingRoomId(roomId);
    getEmptySlots(bookingDate, roomId, booking.time);
    const newCosts = [];
    const weekDay = booking.date.day().toString();
    const isAuditorium = booking.selectedDaysAndRooms.length === 1 ? booking.selectedDaysAndRooms[0].room.type !== 'room' : booking.isAllAuditorium;
    booking.selectedDaysAndRooms.forEach((b) => {
      const setCost = rooms.find((r) => r.id === roomId).roomCosts.filter((r) => r.isAuditoriumRoom === isAuditorium)
        .find((r) => (Number(b.time.split(':')[0]) <= 17 ? r.time === '17:00' : r.time === '18:00') && (r.weekDay === weekDay || (r.weekDay === '6' && weekDay === '0')))?.cost;
      newCosts.push({ id: b.id, cost: setCost });
    });
    setCosts(newCosts);
    if (getRole()?.value === 'trainer' || (selectedUser && getRole(users.find((u) => u.id === selectedUser)?.role || selectedUserRole)?.value === 'trainer')) {
      setCustomTrainerPriceArray(getCustomTrainerPrices(null, null, roomId));
    }
  };

  const onChangeTime = (newTime) => {
    const newCosts = [];
    const weekDay = booking.date.day().toString();
    const isAuditorium = booking.selectedDaysAndRooms.length === 1 ? booking.selectedDaysAndRooms[0].room.type !== 'room' : booking.isAllAuditorium;
    booking.selectedDaysAndRooms.forEach((b) => {
      const setCost = rooms.find((r) => r.id === bookingRoomId).roomCosts.filter((r) => r.isAuditoriumRoom === isAuditorium)
        .find((r) => (Number(newTime.split(':')[0]) <= 17 ? r.time === '17:00' : r.time === '18:00') && (r.weekDay === weekDay || (r.weekDay === '6' && weekDay === '0')))?.cost;
      newCosts.push({ id: b.id, cost: setCost });
    });
    setCosts(newCosts);
    if (getRole()?.value === 'trainer' || (selectedUser && getRole(users.find((u) => u.id === selectedUser)?.role || selectedUserRole)?.value === 'trainer')) {
      setCustomTrainerPriceArray(getCustomTrainerPrices(null, newTime));
    }
  };

  const onChangeDate = (date) => {
    setBookingDate(date);
    getEmptySlots(date, bookingRoomId, booking.time);
  };

  const onChangeRoomType = (isRoomInput) => {
    setIsRoom(isRoomInput);
    const isAuditorium = !isRoomInput;
    const weekDay = booking.date.day().toString();
    const newCosts = [];
    booking.selectedDaysAndRooms.forEach((b) => {
      const setCost = b.cost
      || b.room?.roomCosts.filter((r) => r.isAuditoriumRoom === isAuditorium)
        .find((r) => (Number(b.time.split(':')[0]) <= 17 ? r.time === '17:00' : r.time === '18:00') && (r.weekDay === weekDay || (r.weekDay === '6' && weekDay === '0')))?.cost;
      newCosts.push({ id: b.id, cost: setCost });
    });
    setCosts(newCosts);
    if (getRole()?.value === 'trainer' || (selectedUser && getRole(users.find((u) => u.id === selectedUser)?.role)?.value === 'trainer')) {
      setCustomTrainerPriceArray(getCustomTrainerPrices(isAuditorium));
    }
  };

  const onChangePrice = (newCost, id) => {
    setCosts(costs.map((c) => (c.id === id ? { ...c, cost: newCost } : c)));
  };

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

  const moscowDate = dayjs().add(new Date().getTimezoneOffset(), 'minute').add(3, 'h');
  // const isSmallPart = booking.selectedDaysAndRooms[0].room.linkedRoomId && !booking.selectedDaysAndRooms[0].room.isMain;
  let isDisabled = false;
  // let isReservDisabled = false;
  if (isClient) {
    isDisabled = moscowDate.startOf('d').isAfter(booking.date.startOf('d')) || (moscowDate.isSame(booking.date, 'd') && Number(booking.selectedDaysAndRooms[0].time.split(':')[0]) <= moscowDate.hour());
    // isReservDisabled = moscowDate.startOf('d').add(isRoom ? 8 : 31, 'd').isAfter(booking.date.startOf('d'));
  } else {
    // isReservDisabled = booking.date.startOf('d').isAfter(moscowDate.startOf('d').add(isRoom ? 8 : 31, 'd'));
  }

  const isClientNowWeekly = isClient && customLocationsLogicIds.includes(selectedLocation.id);
  const isShowWeeklyBookingOption = !isClientNowWeekly && !booking.isEdit && !booking.isMultipleRooms
  && (!booking.isAuditorium || (booking.isAuditorium && !isClient))
  && !(booking.selectedDaysAndRooms[0].room.linkedRoomId && !booking.selectedDaysAndRooms[0].room.isMain);
  let maxDaysBooking = '';
  if (isClient) {
    if (customLocationsLogicIds.includes(selectedLocation.id)) {
      maxDaysBooking = dayjs().add(14, 'd').toISOString().split('T')[0];
    } else {
      maxDaysBooking = dayjs().add(28, 'd').toISOString().split('T')[0];
    }
  }

  const isAllowChangeType = !booking.isEdit && booking.isAuditorium
  && (!booking.isMultipleRooms || (booking.isMultipleRooms && booking.isAllAuditorium))
   && !(customLocationsLogicIds.includes(selectedLocation.id) && isClient);

  const onChangeUser = (newUser) => {
    setSelectedUser(newUser);
    if (getRole(users.find((u) => u.id === newUser)?.role)?.value === 'trainer') {
      setCustomTrainerPriceArray(getCustomTrainerPrices());
    }
  };

  let totalSum = 0;
  booking.selectedDaysAndRooms.forEach((obj) => {
    totalSum += Number(customTrainerPriceArray.length > 0
      ? customTrainerPriceArray.find((c) => c.id === obj.id)?.cost
      : costs.find((c) => c.id === obj.id)?.cost);
  });

  return (
    <>
      <div className="shadow active" />
      <div className="modal-order modal-common show-block">
        <div className="modal-mobile">
          <div>
            <div className="modal-common__header">
              <h2>{booking.isEdit ? 'Редактировать бронь' : 'Добавить бронь в выбранные слоты'}</h2>
              <button className="action-close btn__close" onClick={onCancelBooking} />
            </div>

            {isAllowChangeType && (
            <div className="typical-form__2row typical-form__switch">
              <label className="typical-form__label typical-form__label_50">
                <span>Вид бронирования</span>
                <div className="switch-button switch-button__room">
                  <input className="typical-form__input switch-button-checkbox" type="checkbox" id="form-isAuditorium" disabled={isDisabled} onChange={(e) => onChangeRoomType(e.target.checked)} checked={isRoom} />
                  <div className="switch-button-label">
                    <div className="switch-button-label-span">Зал</div>
                  </div>
                </div>
              </label>
            </div>
            )}

            {isShowWeeklyBookingOption && (
            <div className="typical-form__2row typical-form__switch">
              <label className="typical-form__label typical-form__label_50">
                <span>Вид бронирования</span>
                <div className="switch-button switch-button__booked">
                  <input className="typical-form__input switch-button-checkbox" type="checkbox" disabled={isDisabled} checked={isWeekly} onChange={(e) => onChangeType(e.target.checked)} />
                  <div className="switch-button-label">
                    <div className="switch-button-label-span">Одноразовая</div>
                  </div>
                </div>
              </label>
              {isWeekly && (
              <div className="typical-form__label typical-form__label_50 typical-form__3elm">
                <span>Длительность</span>
                <div className="typical-form__3elm-wrapper">
                  {!isClient && <button className="link-dotted" onClick={() => onDateEnd(booking.date.add(365, 'd').format('YYYY-MM-DD'))}>Год</button>}
                  {!isClient && <button className="link-dotted" onClick={() => onDateEnd(booking.date.add(184, 'd').format('YYYY-MM-DD'))}>6 мес</button>}
                  <label htmlFor="email" className="typical-form__label typical-form__label_3elm">
                    <input
                      style={{ backgroundImage: 'none', paddingRight: '12px' }}
                      disabled={isDisabled}
                      className={`typical-form__input ${isClient ? '' : 'input-editable'}`}
                      name="dateEnd"
                      type="date"
                      id="form-dateEnd"
                      onChange={(e) => onDateEnd(e.target.value)}
                      value={dateEnd}
                      max={isClient ? dayjs().add(30, 'd').toISOString().split('T')[0] : ''}
                    />
                  </label>
                </div>
              </div>
              )}
            </div>
            )}

            {!booking.isEdit && <input className="typical-form__input input-editable" type="hidden" id="form-date" defaultValue={booking.dateString} />}
            {!booking.isEdit && !booking.isMultipleRooms && <input className="typical-form__input input-editable" type="hidden" id={`form-time-${booking.selectedDaysAndRooms[0].id}`} defaultValue={booking.selectedDaysAndRooms[0].time} />}
            {booking.isEdit
          && (
          <div className="typical-form__2row">
            <label className="typical-form__label typical-form__label_50">
              <span>Дата</span>
              <input
                style={{ backgroundImage: 'none', paddingRight: '12px' }}
                className={`typical-form__input ${isClient ? '' : 'input-editable'}`}
                type="date"
                id="form-date"
                disabled={isDisabled}
                defaultValue={booking.dateString}
                onChange={(e) => onChangeDate(e.target.value)}
                max={maxDaysBooking}
              />
            </label>
            <label className="typical-form__label typical-form__label_50">
              <span>Время</span>
              <select className="typical-form__input input-editable" id={`form-time-${booking.selectedDaysAndRooms[0].id}`} disabled={isDisabled} defaultValue={booking.selectedDaysAndRooms[0].time} onChange={(e) => onChangeTime(e.target.value)}>
                {locationTimeOptions.map((u) => <option key={u} value={u.split('-')[0]}>{u}</option>)}
              </select>
            </label>
          </div>
          )}

            {!booking.isEdit && !booking.isMultipleRooms && <input className="typical-form__input input-editable" type="hidden" id={`form-room-${booking.selectedDaysAndRooms[0].id}`} defaultValue={booking.selectedDaysAndRooms[0].room.id} />}
            {booking.isEdit
          && (
          <div className="typical-form__2row">
            <label className="typical-form__label typical-form__label_50">
              <span>Помещение</span>
              <select className="typical-form__input input-editable" id={`form-room-${booking.selectedDaysAndRooms[0].id}`} disabled={isDisabled} defaultValue={booking.selectedDaysAndRooms[0].room.id} onChange={(e) => onChangeRoom(e.target.value)}>
                {rooms.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </label>
            {dateEnd && (
            <label className="typical-form__label typical-form__label_50">
              <span>Одноразовый перенос?</span>
              <div className="switch-button switch-button__multi">
                <input className="typical-form__input switch-button-checkbox" type="checkbox" id="form-move" onChange={(e) => onChangeMove(e.target.checked)} />
                <div className="switch-button-label">
                  <div className="switch-button-label-span">Одноразовый</div>
                </div>
              </div>
            </label>
            )}
          </div>
          )}


            <div className="typical-form__2row">
              {!isClient && (
              <label className="typical-form__label typical-form__label_50">
                <span>Пользователь</span>
                <Select
                  ref={selectRef}
                  openMenuOnFocus
                  defaultValue={booking.selectedDaysAndRooms[0].user?.id
                    ? { label: booking.selectedDaysAndRooms[0].user?.fullName, value: booking.selectedDaysAndRooms[0].user?.id } : null}
                  isDisabled={isDisabled || isSearchLoading}
                  isLoading={isSearchLoading}
                  isSearchable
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
                  placeholder="фио клиента"
                  onChange={(e) => onChangeUser(e.value)}
                  name="color"
                  onInputChange={(e) => setSearchText(e)}
                  options={
                    booking.selectedDaysAndRooms[0].user?.id && !searchText
                      ? [...orderBy(users, ['fullName']).map((u) => ({ label: u.fullName, value: u.id })), { label: booking.selectedDaysAndRooms[0].user?.fullName, value: booking.selectedDaysAndRooms[0].user?.id }]
                      : orderBy(users, ['fullName']).map((u) => ({ label: u.fullName, value: u.id }))
                  }
                />
              </label>
              )}
              {!booking.isMultipleRooms && (
              <label className="typical-form__label typical-form__label_50">
                <span>Стоимость (₽)</span>
                <input
                  className={`typical-form__input ${isClient ? '' : 'input-editable'}`}
                  name="cost"
                  type="number"
                  min={0}
                  disabled={isClient ? true : isDisabled}
                  id={`form-cost-${booking.selectedDaysAndRooms[0].id}`}
                  value={customTrainerPriceArray.length > 0
                    ? customTrainerPriceArray.find((c) => c.id === booking.selectedDaysAndRooms[0].id)?.cost
                    : costs.find((c) => c.id === booking.selectedDaysAndRooms[0].id)?.cost}
                  onChange={(e) => onChangePrice(e.target.value, booking.selectedDaysAndRooms[0].id)}
                />
              </label>
              )}
            </div>

            {booking.isMultipleRooms && (
            <div>
              <div className="typical-form__title">
                <div style={{ width: '200px' }}>Помещение</div>
                <div style={{ width: '132px' }}>Время</div>
                <div style={{ width: '124px' }}>Стоимость (₽)</div>
              </div>
              {booking.selectedDaysAndRooms.map((obj) => (
                <div className="typical-form__2row" key={obj.room.id + obj.time}>
                  <label className="typical-form__label typical-form__label_20" style={{ width: '200px' }}>
                    <input className="typical-form__input" type="text" value={obj.room.name} disabled />
                    <input className="typical-form__input" type="hidden" value={obj.room.id} id={`form-room-${obj.id}`} disabled={isDisabled} />
                  </label>
                  <label className="typical-form__label typical-form__label_20" style={{ width: '132px' }}>
                    <input className="typical-form__input" type="text" value={`${obj.time}-${Number(obj.time.split(':')[0])}:50`} disabled />
                    <input className="typical-form__input" type="hidden" value={obj.time} id={`form-time-${obj.id}`} disabled={isDisabled} />
                  </label>
                  <label className="typical-form__label typical-form__label_20" style={{ width: '124px' }}>
                    <input
                      className={`typical-form__input ${isClient ? '' : 'input-editable'}`}
                      name="cost"
                      type="number"
                      min={0}
                      id={`form-cost-${obj.id}`}
                      value={customTrainerPriceArray.length > 0
                        ? customTrainerPriceArray.find((c) => c.id === obj.id)?.cost
                        : costs.find((c) => c.id === obj.id)?.cost}
                      onChange={(e) => onChangePrice(e.target.value, obj.id)}
                      disabled={isClient ? true : isDisabled}
                    />
                  </label>
                </div>
              ))}
            </div>
            )}

            {!booking.isMultipleRooms && !isClient && (
            <label className="typical-form__label">
              <span>Комментарий</span>
              <textarea className="typical-form__input input-editable" name="comment" placeholder="Комментарий" id="form-comment" disabled={isDisabled} defaultValue={booking.selectedDaysAndRooms[0].comment} />
            </label>
            )}

            {/* {isClient && selectedLocation.id === '71627fa3-fc6e-4785-9537-245381d4c347' && <div className="typical-form__note">Просим вас обратить внимание, что с 1 января 2024 года будет повышение цен</div>} */}
            <div className="param-booking">
              <div className="param-booking__total">
                Сумма к списанию:
                {' '}
                {totalSum}
                ₽
              </div>
              <div className="modal-btns">
                {!isDisabled && <button className="action-close btn btn_yes btn_rounded" onClick={() => onSaveBooking(false, selectedUser)}>{booking.isEdit ? 'Принять*' : 'Создать*'}</button>}
                {!isDisabled && booking.isEdit
                && (
                <button
                  className="action-close btn btn_no btn_rounded"
                  onClick={isClient ? () => setIsShowConfirmDelete(true) : onDeleteBooking}
                >
                  {`Удалить ${booking.selectedDaysAndRooms[0].isReserve ? 'резерв' : 'бронь'}`}
                </button>
                )}
                {!isDisabled && booking.isEdit && booking.selectedDaysAndRooms[0].isReserve && <button className="action-close btn btn_no btn_rounded" onClick={onBookReserve}>Забронировать</button>}
                <button className="action-close btn btn_no btn_rounded" onClick={onCancelBooking}>Закрыть</button>
                {/* {!isDisabled && !booking.isEdit && !isReservDisabled && !isSmallPart && <button className="action-close btn btn_yes btn_rounded" onClick={() => onSaveBooking(true, selectedUser)}>Зарезервировать</button>} */}
              </div>
            </div>
            <div className="param-agrees">
              <p>
                *соглашаюсь с правилами
                {' '}
                <span className="modal-btns__rules-text" onClick={showRules}>
                  бронирования кабинетов
                </span>
              </p>
            </div>
          </div>
          { isWeekly && (
          <div className="modal__row-slots row-slots">
            <span className="row-slots__title">Выбранные слоты</span>
            {futureBookings.map((b) => {
              const isDone = dayjs().startOf('d').isAfter(dayjs(b.dateString).startOf('d'));
              const isBorder = booking.date.startOf('d').isSame(dayjs(b.dateString).startOf('d'), 'd') || (dayjs(b.dateString).startOf('d').isAfter(booking.date.startOf('d')) && isMoveAll);
              return (
                <div className="row-slots__item">
                  <span
                    className="row-slots__border"
                    key={b.dateString}
                    style={{
                      textDecoration: isDone ? 'line-through' : '',
                      border: isBorder ? '1px solid green' : '',
                      borderRadius: isBorder ? '5px' : '',
                    }}
                  >
                    {b.dateString}
                  </span>
                </div>
              );
            })}
          </div>
          )}
        </div>
      </div>
      {isShowConfirmDelete && (
      <ConfirmDeleteModal
        onConfirm={() => { setIsShowConfirmDelete(false); onDeleteBooking(); }}
        onCancel={() => setIsShowConfirmDelete(false)}
      />
      )}
    </>
  );
}

BookingModal.propTypes = {
  booking: PropTypes.shape().isRequired,
  onSaveBooking: PropTypes.func.isRequired,
  onCancelBooking: PropTypes.func.isRequired,
  rooms: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  locationTimeOptions: PropTypes.arrayOf(PropTypes.string).isRequired,
  onDeleteBooking: PropTypes.func.isRequired,
  getEmptySlots: PropTypes.func.isRequired,
  onBookReserve: PropTypes.func.isRequired,
  selectedLocation: PropTypes.shape().isRequired,
  showRules: PropTypes.func.isRequired,
};

export default BookingModal;
