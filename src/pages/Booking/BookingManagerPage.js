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
import getRole from '../../utils/getRole';


function BookingManagerPage({
  calendarPicker, onChangeMonth, selectedLocation, locations, onSelectLocation, onSelectDate, bookings, onSelectRoom,
  onSelectBooking, selectedDaysAndRooms, onSelectDaysAndRooms, onBookClick, onSelectToday, isShowComments, toggleShowComments,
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
            <span onClick={toggleShowComments} className="show-comment">{isShowComments ? 'скрыть комментарии' : 'показать комментарии'}</span>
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
              {Array(timeLength).fill(0).map((_, index) => <li key={index} className={`calendar-list__cell calendar-list__nopadding ${isShowComments ? 'comment-active' : ''}`}><span>{`${(selectedLocation.timeFrom + index).toString().length === 1 ? `0${selectedLocation.timeFrom + index}` : selectedLocation.timeFrom + index}:00`}</span></li>) }
              {isCurrentDate && !(selectedLocation.id === '25bbbe3c-99ba-4525-a72a-c67250ec0e04' && getRole()?.value === 'admin') && <CurrentTimeLine time={currentTime} width={selectedLocation.rooms.length * 150 + 110} />}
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
                <li className="calendar-list__title calendar-list__title_visible">
                  <div className="calendar-list__title-wrap">
                    <span className="calendar-list__title-name">{room.name}</span>
                    <span className="calendar-list__title-more" onClick={() => onSelectRoom(room)}>
                      детали
                    </span>
                  </div>
                </li>
                {Array(timeLength).fill(0).map((_, index) => {
                  const time = (selectedLocation.timeFrom + index).toString().length === 1 ? `0${selectedLocation.timeFrom + index}` : selectedLocation.timeFrom + index;
                  const booking = bookings.find((b) => b.room?.id === room.id && b.time === `${time}:00`);
                  const picked = selectedDaysAndRooms.find((cell) => cell.room?.id === room.id && cell.time === `${time}:00`);

                  if (booking) {
                    if (booking.isReserve) {
                      return (
                        <li style={{ zIndex: 2 }} className={`calendar-list__cell ${isShowComments ? 'comment-active' : ''}`} key={index} title={booking.comment}>
                          <div style={booking?.room?.linkedRoomId && booking?.type === 'group' ? { width: '290px', marginLeft: '-150px' } : {}} className="order-active order_reserv" onClick={() => onSelectBooking(booking)}>
                            <span className="order-title">{booking.dateEnd ? booking.type === 'group' ? 'Резерв еженед. группа' : 'Резерв еженед. кабинет' : booking.type === 'group' ? 'Резерв группа' : 'Резерв кабинет'}</span>
                            <span>{`${booking.user?.lastName} ${booking.user?.firstName}`}</span>
                            {isShowComments && <div className="calendar-list__comment">{booking.comment}</div>}
                            <div className="slot-adress">
                              <span>{booking?.time}</span>
                            </div>
                          </div>
                        </li>
                      );
                    }
                    return (
                      <li style={{ zIndex: 2 }} className={`calendar-list__cell ${isShowComments ? 'comment-active' : ''}`} key={index} title={booking.comment}>
                        <div style={booking?.room?.linkedRoomId && booking?.type === 'group' ? { width: '290px', marginLeft: '-150px' } : {}} className={`order-active order_${booking.type === 'group' ? 'group' : booking.dateEnd ? 'regular' : 'normal'} ${booking.isWasRegular ? 'order_alone' : ''}`} onClick={() => onSelectBooking(booking)}>
                          <span>{booking.user?.shortName}</span>
                          <span className="order-title">{`${getBookingTypeName(booking.type, !!booking.dateEnd)} (${booking.cost}₽)`}</span>
                          {isShowComments && <div className="calendar-list__comment">{booking.comment}</div>}
                          <div className="slot-adress">
                            <span>{booking?.time}</span>
                          </div>
                        </div>
                      </li>
                    );
                  }
                  if (picked) {
                    return (
                      <li className={`calendar-list__cell pick ${isShowComments ? 'comment-active' : ''}`} onClick={() => onSelectDaysAndRooms({ room, time: `${time}:00`, isAdd: false })} key={index}>
                        <div className="slot-adress">
                          <span>{`${time}:00`}</span>
                        </div>
                      </li>
                    );
                  }
                  return (
                    <li className={`calendar-list__cell empty ${isShowComments ? 'comment-active' : ''}`} onClick={() => onSelectDaysAndRooms({ room, time: `${time}:00`, isAdd: true })} key={index}>
                      <div className="slot-adress">
                        <span>{`${time}:00`}</span>
                      </div>
                    </li>
                  );
                  // return <li className="calendar-list__cell expired" style={{ cursor: 'initial' }} key={index} />;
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


BookingManagerPage.propTypes = {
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
  isShowComments: PropTypes.bool.isRequired,
  toggleShowComments: PropTypes.func.isRequired,
  onSelectRoom: PropTypes.func.isRequired,
};

BookingManagerPage.defaultProps = {
  selectedLocation: null,
};


export default BookingManagerPage;
