/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable no-nested-ternary */
import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import Cookies from 'universal-cookie';
import BookingPage from './BookingPage';
import BookingModal from './components/BookingModal';
import {
  getBookings, getLocations, getUsers, getWeeklyBookings, bookingInput,
} from '../../utils/http';
import Loader from '../../components/Loader/Loader';
import getNewId from '../../utils/getNewId';


const cookies = new Cookies();
function BookingModule() {
  const [isLoading, setIsLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [originalLocationTimeOptions, setOriginalLocationTimeOptions] = useState([]);
  const [locationTimeOptions, setLocationTimeOptions] = useState([]);
  const [calendarPicker, setCalendarPicker] = useState({
    year: dayjs().year(),
    month: dayjs().month(),
    date: dayjs().date(),
    days: dayjs().daysInMonth(),
    firstDayDayOfWeek: dayjs(`${dayjs().year()}-${dayjs().month() + 1}-1`).day(),
    selectedDate: dayjs(),
  });
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedDaysAndRooms, setSelectedDaysAndRooms] = useState([]);
  const [users, setUsers] = useState([]);
  const [isShowError, setIsShowError] = useState(false);
  const [isShowSuccess, setIsShowSuccess] = useState(false);
  const [bookingsToSave, setBookingsToSave] = useState({ empty: [], busy: [] });


  const getProperDateString = (year, month, day) => `${year}-${month.toString().length === 1 ? `0${month}` : month}-${day.toString().length === 1 ? `0${day}` : day}`;

  const getLocationTimeOptions = (from, to) => {
    const result = [];
    while (from < to) {
      result.push(`${from < 10 ? `0${from}` : from}:00-${from + 1 < 10 ? `0${from + 1}` : from + 1}:00`);
      from += 1;
    }
    return result;
  };

  useEffect(() => {
    getLocations()
      .then((results) => {
        setLocations(results.data);
        if (results.data[0]?.id) {
          const timeOpt = getLocationTimeOptions(results.data[0].timeFrom, results.data[0].timeTo);
          setLocationTimeOptions(timeOpt);
          setOriginalLocationTimeOptions(timeOpt);
          const dateString = getProperDateString(calendarPicker.year, calendarPicker.month + 1, calendarPicker.date);
          getBookings({ dateString, location: results.data[0]?.id })
            .then((res) => {
              setBookings(res.data);
              setIsLoading(false);
              setSelectedLocation(results.data[0]);
            });
        } else {
          setIsLoading(false);
        }
      });
  }, []);

  const parseEmptyTimeSlots = (allTimeSlots, bookingsToCheck, roomId, thisBookingTime) => {
    const result = [];
    const thisRoomAndDayUsedSlots = bookingsToCheck.filter((b) => b.room.id === roomId).map((b) => b.time);
    allTimeSlots.forEach((timeSlot) => {
      if (!thisRoomAndDayUsedSlots.includes(timeSlot.split('-')[0]) || thisBookingTime === timeSlot.split('-')[0]) {
        result.push(timeSlot);
      }
    });
    return result;
  };

  const getEmptySlots = async (dateString, roomId, time) => {
    const slotsRes = await getBookings({ dateString, location: selectedLocation.id });
    const book = slotsRes.data;
    setLocationTimeOptions(parseEmptyTimeSlots(originalLocationTimeOptions, book, roomId, time));
  };

  const onChangeMonth = (direction) => {
    const newDate = dayjs(getProperDateString(calendarPicker.year, calendarPicker.month + 1 + direction, 1));
    setCalendarPicker({
      year: newDate.year(),
      month: newDate.month(),
      date: newDate.date(),
      days: newDate.daysInMonth(),
      firstDayDayOfWeek: newDate.day(),
      selectedDate: calendarPicker.selectedDate,
    });
  };

  const onSelectLocation = (newLocation) => {
    setIsLoading(true);
    const dateString = getProperDateString(calendarPicker.selectedDate.year(),
      calendarPicker.selectedDate.month() + 1, calendarPicker.selectedDate.date());
    setLocationTimeOptions(getLocationTimeOptions(newLocation.timeFrom, newLocation.timeTo));

    getBookings({ dateString, location: newLocation.id })
      .then((res) => {
        setBookings(res.data);
        setIsLoading(false);
        setSelectedLocation(newLocation);
      });
  };

  const onSelectDate = (selectedDay) => {
    setIsLoading(true);
    const dateString = getProperDateString(calendarPicker.year, calendarPicker.month + 1, selectedDay);
    const newDate = dayjs(dateString);
    getBookings({ dateString, location: selectedLocation?.id })
      .then((res) => {
        setBookings(res.data);
        setIsLoading(false);
        setCalendarPicker({ ...calendarPicker, selectedDate: newDate });
        setSelectedDaysAndRooms([]);
      });
  };

  const onSelectBooking = async (booking) => {
    let usersList = users;
    if (usersList.length === 0) {
      const usersListResult = await getUsers();
      usersList = usersListResult.data;
      setUsers(usersList);
    }
    setSelectedBooking({
      dateString: calendarPicker.selectedDate.format('YYYY-MM-DD'),
      date: calendarPicker.selectedDate,
      selectedDaysAndRooms: [booking],
      isEdit: true,
      isAuditorium: booking.room.type === 'auditorium',
      isMultipleRooms: false,
    });
    setLocationTimeOptions(parseEmptyTimeSlots(originalLocationTimeOptions, bookings, booking.room.id, booking.time));
  };

  const onSelectDaysAndRooms = (obj) => {
    if (obj.isAdd) {
      setSelectedDaysAndRooms([...selectedDaysAndRooms, { ...obj, id: getNewId() }]);
    }
    if (!obj.isAdd) {
      setSelectedDaysAndRooms(selectedDaysAndRooms.filter((e) => !(e.room.id === obj.room.id && obj.time === e.time)));
    }
  };

  const onBookClick = async () => {
    let usersList = users;
    if (usersList.length === 0) {
      const usersListResult = await getUsers();
      usersList = usersListResult.data;
      setUsers(usersList);
    }
    const isAuditorium = !!selectedDaysAndRooms.find((o) => o.room.type === 'auditorium');
    const isMultipleRooms = selectedDaysAndRooms.length > 1;
    setSelectedBooking({
      dateString: calendarPicker.selectedDate.format('YYYY-MM-DD'),
      date: calendarPicker.selectedDate,
      selectedDaysAndRooms,
      isEdit: false,
      isAuditorium,
      isMultipleRooms,
    });
  };

  const parseBookingSave = (newBookingObj, arrayToSave, isEdit) => {
    const id = isEdit ? newBookingObj.editBooking_id : newBookingObj.newBooking_id;
    const savedObj = arrayToSave.find((o) => (isEdit ? o.editBooking_id === id : o.newBooking_id === id));
    const returnObj = {
      id,
      time: savedObj.time,
      cost: savedObj.cost,
      comment: savedObj.comment,
      type: savedObj.type,
      room: selectedLocation.rooms.find((r) => r.id === savedObj.room_id),
      user: users.find((u) => u.id === savedObj.user_id),
      isAuditorium: savedObj.isAuditorium,
      dateEnd: dayjs(savedObj.dateEnd),
      parentBooking: newBookingObj.parentBooking_id,
    };
    return returnObj;
  };

  const confirmSave = (bookingsArray, isEdit) => {
    bookingInput(bookingsArray)
      .then((result) => {
        let isError = false;
        let bookingsToState = [...bookings];
        result.forEach((newBookingObj) => {
          const bookingToUpdate = parseBookingSave(newBookingObj, bookingsArray, isEdit || selectedBooking.isEdit);
          if (!newBookingObj.existingBookingId) {
            if (calendarPicker.selectedDate.format('YYYY-MM-DD') === newBookingObj.dateString) {
              if (isEdit || selectedBooking.isEdit) {
                bookingsToState = bookingsToState.map((b) => (b.id === bookingToUpdate.id ? bookingToUpdate : b));
              } else {
                bookingsToState.push(bookingToUpdate);
              }
            } else {
              bookingsToState = bookingsToState.filter((b) => b.id !== bookingToUpdate.id);
            }
          } else {
            isError = true;
          }
        });
        setBookings(bookingsToState);
        setSelectedBooking(null);
        setSelectedDaysAndRooms([]);
        setIsLoading(false);
        setIsShowError(isError);
        setIsShowSuccess(!isError);
        setBookingsToSave({ empty: [], busy: [] });
      });
  };

  const onSaveBooking = (isReserve) => {
    setIsLoading(true);

    const user_id = document.getElementById('form-user')?.value || null;
    const date = document.getElementById('form-date')?.value || null; // 2023-08-02
    const comment = document.getElementById('form-comment')?.value || null;
    const dateEnd = document.getElementById('form-dateEnd')?.value || null;
    const isAuditorium = !document.getElementById('form-isAuditorium')?.checked && selectedBooking.isAuditorium;
    const moveAll = document.getElementById('form-move')?.checked || null;

    // Обычная бронь, создание/редактирование, зал/кабинет, одно/несколько
    if ((!dateEnd && !moveAll) || (dateEnd && !moveAll && selectedBooking.isEdit)) {
      const bookingsArray = [];
      selectedBooking.selectedDaysAndRooms.forEach((obj) => {
        const roomCost = document.getElementById(`form-cost-${obj.id}`).value || null;
        const roomTime = document.getElementById(`form-time-${obj.id}`).value || null;
        const roomId = document.getElementById(`form-room-${obj.id}`).value || null;

        let type = 'normal';
        if (isReserve) {
          type = 'reserv';
        } else if (obj.room.type === 'auditorium') {
          type = 'group';
        }

        bookingsArray.push({
          date,
          dateString: date,
          time: roomTime,
          user_id,
          cost: roomCost,
          room_id: roomId,
          token: cookies.get('token'),
          changeDate: dayjs().format('YYYY-MM-DD'),
          comment,
          type,
          editBooking_id: selectedBooking.isEdit ? obj.id : null,
          newBooking_id: selectedBooking.isEdit ? null : obj.id,
          isAuditorium,
          dateEnd: null,
          parentBooking_id: null,
        });
      });

      bookingInput(bookingsArray)
        .then((result) => {
          let isError = false;
          let bookingsToState = [...bookings];
          result.forEach((newBookingObj) => {
            const bookingToUpdate = parseBookingSave(newBookingObj, bookingsArray, selectedBooking.isEdit);
            if (!newBookingObj.existingBookingId) {
              if (calendarPicker.selectedDate.format('YYYY-MM-DD') === newBookingObj.dateString) {
                if (selectedBooking.isEdit) {
                  bookingsToState = bookingsToState.map((b) => (b.id === bookingToUpdate.id ? bookingToUpdate : b));
                } else {
                  bookingsToState.push(bookingToUpdate);
                }
              } else {
                bookingsToState = bookingsToState.filter((b) => b.id !== bookingToUpdate.id);
              }
            } else {
              isError = true;
            }
          });
          setBookings(bookingsToState);
          setSelectedBooking(null);
          setSelectedDaysAndRooms([]);
          setIsLoading(false);
          setIsShowError(isError);
          setIsShowSuccess(!isError);
        });
    } else {
      // работа с еженедельными бронированиями

      if (!selectedBooking.isEdit) {
        // создаем новую недельную

        // Собираем массив дат предстоящих броней
        const dateStringArray = [];
        let dateStartCalc = dayjs(date).startOf('d');
        const dateEndCalc = dayjs(dateEnd).startOf('d');
        let safeCount = 0;
        while (dateEndCalc.diff(dateStartCalc) >= 0 && safeCount < 100) {
          dateStringArray.push(dateStartCalc.format('YYYY-MM-DD'));
          dateStartCalc = dateStartCalc.add(7, 'd');
          safeCount += 1;
        }
        // ищем заняты они или нет
        const roomId = selectedBooking.selectedDaysAndRooms[0].room.id;
        const { time } = selectedBooking.selectedDaysAndRooms[0];
        const cost = document.getElementById(`form-cost-${selectedBooking.selectedDaysAndRooms[0].id}`).value || null;
        getWeeklyBookings({
          dateStringArray: dateStringArray.join(','), room: roomId, time, pageSize: 60,
        })
          .then((res) => {
            const bookingsArray = [];
            const busyDays = [];
            dateStringArray.forEach((dateString) => {
              const existingBooking = res.data.find((b) => b.dateString === dateString && b.time === time);
              if (!existingBooking) {
                bookingsArray.push({
                  dateEnd,
                  dateString,
                  date: dayjs(dateString).format('YYYY-MM-DD'),
                  time,
                  user_id,
                  cost,
                  room_id: roomId,
                  token: cookies.get('token'),
                  changeDate: dayjs().format('YYYY-MM-DD'),
                  comment,
                  type: 'regular',
                  newBooking_id: dateString === date ? selectedBooking.selectedDaysAndRooms[0].id : getNewId(),
                  parentBooking_id: selectedBooking.selectedDaysAndRooms[0].id,
                  isAuditorium: false,
                });
              } else {
                busyDays.push(dateString);
              }
            });

            if (busyDays.length === 0) {
              // сохраняем бронирования
              confirmSave(bookingsArray);
            } else {
              setBookingsToSave({
                empty: bookingsArray,
                busy: busyDays,
              });
              setSelectedBooking(null);
              setIsShowError(true);
              setIsLoading(false);
            }
          });
      }

      if (selectedBooking.isEdit) {
        // редактируем недельную
        // Перенесоим все
        if (moveAll) {
          const dateStringArray = [];
          const dateDiff = dayjs(date).startOf('d').diff(selectedBooking.date.startOf('d'), 'd');
          let dateStartCalc = dayjs(date).startOf('d');
          const dateEndCalc = dayjs(selectedBooking.selectedDaysAndRooms[0].dateEnd).startOf('d').add(dateDiff, 'd');
          let safeCount = 0;
          while (dateEndCalc.diff(dateStartCalc) >= 0 && safeCount < 100) {
            dateStringArray.push(dateStartCalc.format('YYYY-MM-DD'));
            dateStartCalc = dateStartCalc.add(7, 'd');
            safeCount += 1;
          }

          const time = document.getElementById(`form-time-${selectedBooking.selectedDaysAndRooms[0].id}`).value || null;
          const roomId = document.getElementById(`form-room-${selectedBooking.selectedDaysAndRooms[0].id}`).value || null;
          const cost = document.getElementById(`form-cost-${selectedBooking.selectedDaysAndRooms[0].id}`).value || null;
          Promise.all([
            getWeeklyBookings({
              dateStringArray: dateStringArray.join(','), room: roomId, time, pageSize: 30,
            }),
            getWeeklyBookings({
              parentBooking: selectedBooking.selectedDaysAndRooms[0].parentBooking, pageSize: 30,
            }),
          ])
            .then((results) => {
              const bookingsToMove = [{ id: selectedBooking.selectedDaysAndRooms[0].id, dateString: date }, ...results[1].data];
              const bookingsArray = [];
              const busyDays = [];
              dateStringArray.forEach((dateString) => {
                const existingBooking = results[0].data.find((b) => b.dateString === dateString && b.time === time);
                if (!existingBooking) {
                  const bookingToMove = bookingsToMove.find((b) => dayjs(b.dateString).add(dateDiff, 'd').format('YYYY-MM-DD') === dateString);
                  bookingsArray.push({
                    editBooking_id: bookingToMove.id,
                    dateString,
                    cost,
                    date: dayjs(dateString).format('YYYY-MM-DD'),
                    time,
                    user_id,
                    comment,
                    room_id: roomId,
                    dateEnd: dateEndCalc.format('YYYY-MM-DD'),
                    type: 'regular',
                  });
                } else {
                  busyDays.push(dateString);
                }
              });

              if (busyDays.length === 0) {
                // сохраняем бронирования
                confirmSave(bookingsArray);
              } else {
                setBookingsToSave({
                  empty: bookingsArray,
                  busy: busyDays,
                });
                setSelectedBooking(null);
                setIsShowError(true);
                setIsLoading(false);
              }
            });
        }
      }
    }
  };

  const onCancelBooking = () => {
    setSelectedBooking(null);
  };
  const onDeleteBooking = () => {
    setIsLoading(true);
    bookingInput({
      editBooking_id: selectedBooking.selectedDaysAndRooms[0].id,
      isDeleted: true,
      token: cookies.get('token'),
      changeDate: dayjs().format('YYYY-MM-DD'),
    })
      .then(() => {
        setBookings(bookings.filter((b) => b.id !== selectedBooking.selectedDaysAndRooms[0].id));
        setSelectedBooking(null);
        setSelectedDaysAndRooms([]);
        setIsLoading(false);
      });
  };

  return (
    <>
      <BookingPage
        calendarPicker={calendarPicker}
        onChangeMonth={onChangeMonth}
        selectedLocation={selectedLocation}
        locations={locations}
        onSelectLocation={onSelectLocation}
        onSelectDate={onSelectDate}
        bookings={bookings}
        isLoading={isLoading}
        onSelectBooking={onSelectBooking}
        selectedDaysAndRooms={selectedDaysAndRooms}
        onSelectDaysAndRooms={onSelectDaysAndRooms}
        onBookClick={onBookClick}
      />
      {selectedBooking && (
      <BookingModal
        booking={selectedBooking}
        onSaveBooking={onSaveBooking}
        onCancelBooking={onCancelBooking}
        users={users}
        rooms={selectedLocation.rooms}
        locationTimeOptions={locationTimeOptions}
        onDeleteBooking={onDeleteBooking}
        getEmptySlots={getEmptySlots}
      />
      )}
      {isLoading && <Loader />}
      {isShowError && (
        <>
          <div className="shadow active" />
          <div className="modal-create-user modal-common jsdata__top-up-account show-block">
            <div className="modal-mobile">
              <div className="modal-common__header">
                <h2>Оповещение</h2>
                <button className="action-close btn__close" onClick={() => setIsShowError(false)} />
              </div>
              <div className="typical-form__note">
                <p>
                  <strong>Внимание!</strong>
                  {' '}
                  Некоторые бронирования не удалось сохранить
                </p>
              </div>
              {bookingsToSave.busy.length > 0 && (
              <div>
                <div>Занятые слоты</div>
                <div>{bookingsToSave.busy.join(', ')}</div>
              </div>
              )}
              <div className="modal-btns">
                {bookingsToSave.busy.length > 0 && (<button className="action-close btn btn_yes btn_rounded" onClick={() => confirmSave(bookingsToSave.empty, true)}>Сохранить доступные</button>)}
                <button className="action-close btn btn_yes btn_rounded" onClick={() => setIsShowError(false)}>Закрыть</button>
              </div>
            </div>
          </div>
        </>
      )}
      {isShowSuccess && (
        <>
          <div className="shadow active" />
          <div className="modal-create-user modal-common jsdata__top-up-account show-block">
            <div className="modal-mobile">
              <div className="modal-common__header">
                <h2>Оповещение</h2>
                <button className="action-close btn__close" onClick={() => setIsShowSuccess(false)} />
              </div>
              <div className="typical-form__note">
                <p>
                  <strong>Внимание!</strong>
                  {' '}
                  Бронирования успешно сохранены
                </p>
              </div>
              <div className="modal-btns">
                <button className="action-close btn btn_yes btn_rounded" onClick={() => setIsShowSuccess(false)}>Закрыть</button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}


export default BookingModule;
