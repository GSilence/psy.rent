/* eslint-disable prefer-destructuring */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable react/button-has-type */
import React from 'react';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import monthNames from '../../utils/monthNames';
import getBookingTypeName from '../../utils/getBookingTypeName';
import userDefaultLogo from '../../assets/images/defaultuserlogo.jpg';
import CurrentTimeLine from './components/CurrentTimeLine';
import customLocationsLogicIds from '../../utils/customLocationsLogicIds';


function BookingClientPage({
  calendarPicker, onChangeMonth, selectedLocation, locations, onSelectLocation, onSelectDate, bookings, onSelectRoom,
  onSelectBooking, selectedDaysAndRooms, onSelectDaysAndRooms, onBookClick, onSelectToday, userBookings,
}) {
  const startDays = (calendarPicker.firstDayDayOfWeek === 0 ? 1 : 8 - calendarPicker.firstDayDayOfWeek);
  const rows = 1 + Math.ceil((calendarPicker.days - startDays) / 7);
  const isSameYearAndMonth = calendarPicker.year === calendarPicker.selectedDate.year()
  && calendarPicker.month === calendarPicker.selectedDate.month();
  const timeLength = selectedLocation ? selectedLocation.timeTo - selectedLocation.timeFrom : 0;

  const isCurrentDate = dayjs().isSame(calendarPicker.selectedDate, 'D');
  const currentTime = parseFloat(dayjs().format('HH.mm'));

  return (
    <div className="content content_booking">
      <div className="content-wrapper">
        <div className="client-header">
          <div className="table">
            <div className="table-title">
              <div className="table-title__current">
                <span>{`${monthNames[calendarPicker.month]} ${calendarPicker.year}`}</span>
                <div className="go-today" onClick={onSelectToday}>Сегодня</div>
              </div>
              <ul className="month-navigation">
                <li className="month-navigation__left" onClick={() => onChangeMonth(-1)} />
                <li className="month-navigation__right" onClick={() => onChangeMonth(1)} />
              </ul>
            </div>
            <table className="table-calendar">
              <tbody>
                <tr>
                  <th>Пн</th>
                  <th>Вт</th>
                  <th>Ср</th>
                  <th>Чт</th>
                  <th>Пт</th>
                  <th>Сб</th>
                  <th>Вс</th>
                </tr>
                {Array(rows).fill(0).map((_, rowIndex) => {
                  if (rowIndex === 0) {
                    return (
                      <tr key={rowIndex}>
                        {Array(7).fill(0).map((__, colIndex) => {
                          const date = Math.floor(((rowIndex * 7)) + colIndex - 6 + startDays);
                          if (date <= 0) {
                            return <td key={colIndex}><span className="date">&nbsp;</span></td>;
                          }
                          if (isSameYearAndMonth && date === calendarPicker.selectedDate.date()) {
                            return <td key={colIndex}><span className={`date active ${date === dayjs().date() ? 'current' : ''}`}>{date}</span></td>;
                          }
                          return <td key={colIndex}><span className={`date ${isSameYearAndMonth && date === dayjs().date() ? 'current' : ''}`} onClick={() => onSelectDate(date)}>{date}</span></td>;
                        })}
                      </tr>
                    );
                  }
                  return (
                    <tr key={rowIndex}>
                      {Array(7).fill(0).map((__, colIndex) => {
                        const date = Math.floor(((rowIndex * 7)) + colIndex - 6 + startDays);
                        if (date <= calendarPicker.days) {
                          if (isSameYearAndMonth && date === calendarPicker.selectedDate.date()) {
                            return <td key={colIndex}><span className={`date active ${date === dayjs().date() ? 'current' : ''}`}>{date}</span></td>;
                          }
                          return <td key={colIndex}><span className={`date ${isSameYearAndMonth && date === dayjs().date() ? 'current' : ''}`} onClick={() => onSelectDate(date)}>{date}</span></td>;
                        }
                        return <td key={colIndex}><span className="date">&nbsp;</span></td>;
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="location">
            <div className="subcontent-menu">
              {locations.map((l) => (
                <div
                  key={l.id}
                  onClick={() => onSelectLocation(l)}
                  className={l.id === selectedLocation?.id ? 'subcontent-menu__adress active' : 'subcontent-menu__adress'}
                >
                  <div className="subcontent-menu__img">
                    <img src={l?.logo?.urlLink || userDefaultLogo} alt="лого" />
                  </div>
                  <div className="subcontent-menu__title">
                    <h3>{l.name}</h3>
                    <div className="full-adress__loc">{l.address}</div>
                    <div className="full-adress__time">{`С ${l.timeFrom}:00 до ${l.timeTo}:00`}</div>
                    <div className="full-adress__cont">
                      {l.phone}
                      {', '}
                      {l.email}
                    </div>
                    <div className={`balance-user ${l.sum >= 0 ? 'balance_up' : 'balance_down'}`}>{`${l.sum}₽`}</div>
                  </div>
                  <button className="subcontent-menu__action" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="title-zone">
          <div className="title-zone__title">
            <h2 className="h2_common">{selectedLocation?.name}</h2>
            <p>{selectedLocation?.address}</p>
          </div>
          <ul className="days-navigation">
            <li className="days-navigation__left" onClick={() => onSelectDate(calendarPicker.selectedDate.date() - 1)} />
            <li className="days-navigation__today">{calendarPicker.selectedDate.date() === dayjs().date() ? 'Сегодня' : calendarPicker.selectedDate.date()}</li>
            <li className="days-navigation__right" onClick={() => onSelectDate(calendarPicker.selectedDate.date() + 1)} />
          </ul>
        </div>
        {selectedLocation && (
        <div className="calendar-list__wrapper calendar-list__admin">
          <div className="calendar-list">
            <ul className="calendar-list__row calendar-list__time" style={{ position: 'relative' }}>
              <li className="calendar-list__cell calendar-list__noborder" />
              {Array(timeLength).fill(0).map((_, index) => <li key={index} className="calendar-list__cell calendar-list__nopadding"><span>{`${(selectedLocation.timeFrom + index).toString().length === 1 ? `0${selectedLocation.timeFrom + index}` : selectedLocation.timeFrom + index}:00`}</span></li>) }
              {isCurrentDate && <CurrentTimeLine time={currentTime} width={selectedLocation.rooms.length * 150 + 110} />}
            </ul>
            {selectedLocation.rooms.map((room) => (
              <ul className="calendar-list__row calendar-list__office" key={room.id}>
                <li className="calendar-list__title calendar-list__title-hidden" onClick={() => onSelectRoom(room)}>
                  <div className="calendar-list__title-wrap">
                    <span className="calendar-list__title-name">{room.name}</span>
                    <span className="calendar-list__title-more">
                      детали
                    </span>
                  </div>
                </li>
                <li className="calendar-list__title calendar-list__title_visible" onClick={() => onSelectRoom(room)}>
                  <div className="calendar-list__title-wrap">
                    <span className="calendar-list__title-name">{room.name}</span>
                    <span className="calendar-list__title-more">
                      детали
                    </span>
                  </div>
                </li>
                {Array(timeLength).fill(0).map((_, index) => {
                  const time = (selectedLocation.timeFrom + index).toString().length === 1 ? `0${selectedLocation.timeFrom + index}` : selectedLocation.timeFrom + index;
                  const bookingBusy = bookings.find((b) => (b.room?.id === room.id || (b.room?.linkedRoomId === room.id && b.type === 'group')) && b.time === `${time}:00`);
                  const picked = selectedDaysAndRooms.find((cell) => cell.room?.id === room.id && cell.time === `${time}:00`);
                  const moscowDate = dayjs().add(new Date().getTimezoneOffset(), 'minute').add(3, 'h');

                  const isDisabled = (!calendarPicker.selectedDate.isAfter(moscowDate) && !moscowDate.isSame(calendarPicker.selectedDate, 'D'))
                   || (moscowDate.isSame(calendarPicker.selectedDate, 'D') && selectedLocation.timeFrom + index <= moscowDate.hour())
                   || (customLocationsLogicIds.includes(selectedLocation.id) ? calendarPicker.selectedDate.isAfter(moscowDate.add(14, 'd')) : calendarPicker.selectedDate.isAfter(moscowDate.add(28, 'd')));

                  const bookingUser = userBookings.find((b) => b.room?.id === room.id && b.time === `${time}:00`);
                  if (bookingUser) {
                    if (bookingUser.isReserve) {
                      return (
                        <li style={{ zIndex: 2 }} className="calendar-list__cell" key={index}>
                          <div style={bookingUser?.room?.linkedRoomId && bookingUser?.type === 'group' ? { width: '290px', marginLeft: '-150px' } : {}} className="order-active order_reserv" onClick={() => onSelectBooking(bookingUser)}>
                            <span className="order-title">{bookingUser.dateEnd ? bookingUser.type === 'group' ? 'Резерв еженед. группа' : 'Резерв еженед. кабинет' : bookingUser.type === 'group' ? 'Резерв группа' : 'Резерв кабинет'}</span>
                            <div className="slot-adress">
                              {/* <span>{bookingUser?.room?.name}</span> */}
                              <span>{bookingUser?.time}</span>
                            </div>
                          </div>
                        </li>
                      );
                    }
                    return (
                      <li style={{ zIndex: 2 }} className="calendar-list__cell" key={index}>
                        <div style={bookingUser?.room?.linkedRoomId && bookingUser?.type === 'group' ? { width: '290px', marginLeft: '-150px' } : {}} className={`order-active order_${bookingUser.type === 'group' ? 'group' : bookingUser.dateEnd ? 'regular' : 'normal'} ${bookingUser.isWasRegular ? 'order_alone' : ''}`} onClick={() => onSelectBooking(bookingUser)}>
                          <span className="order-title">{getBookingTypeName(bookingUser.type, !!bookingUser.dateEnd)}</span>
                          <span>{`${bookingUser.cost}₽`}</span>
                          <div className="slot-adress">
                            {/* <span>{bookingUser?.room?.name}</span> */}
                            <span>{bookingUser?.time}</span>
                          </div>
                        </div>
                      </li>
                    );
                  }

                  if (bookingBusy) {
                    return (
                      <li className="calendar-list__cell booked" style={bookingUser?.room?.linkedRoomId && bookingUser?.type === 'group' ? { width: '290px', cursor: 'initial' } : { cursor: 'initial' }} key={index}>
                        <div className="slot-adress">
                          {/* <span>{room?.name}</span> */}
                          <span>{`${time}:00`}</span>
                        </div>
                      </li>
                    );
                  }

                  if (!isDisabled) {
                    if (picked) {
                      return (
                        <li className="calendar-list__cell pick" onClick={() => onSelectDaysAndRooms({ room, time: `${time}:00`, isAdd: false })} key={index}>
                          <div className="slot-adress">
                            {/* <span>{room?.name}</span> */}
                            <span>{`${time}:00`}</span>
                          </div>
                        </li>
                      );
                    }
                    return (
                      <li className="calendar-list__cell empty" onClick={() => onSelectDaysAndRooms({ room, time: `${time}:00`, isAdd: true })} key={index}>
                        <div className="slot-adress">
                          {/* <span>{room?.name}</span> */}
                          <span>{`${time}:00`}</span>
                        </div>
                      </li>
                    );
                  }
                  return (
                    <li className="calendar-list__cell booked" style={{ cursor: 'initial' }} key={index}>
                      <div className="slot-adress">
                        {/* <span>{room?.name}</span> */}
                        <span>{`${time}:00`}</span>
                      </div>
                    </li>
                  );
                })}

              </ul>
            ))}
          </div>
        </div>
        )}
      </div>
      {selectedDaysAndRooms.length > 0 && <div className="btn pick-up action-common active" onClick={onBookClick}>Забронировать</div>}
    </div>
  );
}


BookingClientPage.propTypes = {
  calendarPicker: PropTypes.shape().isRequired,
  onChangeMonth: PropTypes.func.isRequired,
  selectedLocation: PropTypes.shape(),
  locations: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  onSelectLocation: PropTypes.func.isRequired,
  onSelectDate: PropTypes.func.isRequired,
  bookings: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  onSelectBooking: PropTypes.func.isRequired,
  selectedDaysAndRooms: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  onSelectDaysAndRooms: PropTypes.func.isRequired,
  onBookClick: PropTypes.func.isRequired,
  onSelectToday: PropTypes.func.isRequired,
  userBookings: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  onSelectRoom: PropTypes.func.isRequired,
};

BookingClientPage.defaultProps = {
  selectedLocation: null,
};


export default BookingClientPage;
