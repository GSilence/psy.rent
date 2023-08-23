
import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { orderBy } from 'lodash';
import Cookies from 'universal-cookie';
import BookingClientPage from './BookingClientPage';
import BookingModal from './components/BookingModal';
import {
  getLocations, bookingInput, getUserBalance, getBookingsBusy, getBookingsUser, getWeeklyBookings,
} from '../../utils/http';
import Loader from '../../components/Loader/Loader';
import getNewId from '../../utils/getNewId';
import Notification from '../../components/Notification/Notification';
import BookingAlternativesModal from './components/BookingAlternativesModal';


const cookies = new Cookies();
function BookingClientModule() {
  const [isLoading, setIsLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [userBookings, setUserBookings] = useState([]);
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedDaysAndRooms, setSelectedDaysAndRooms] = useState([]);
  const [locationTimeOptions, setLocationTimeOptions] = useState([]);
  const [originalLocationTimeOptions, setOriginalLocationTimeOptions] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [calendarPicker, setCalendarPicker] = useState({
    year: dayjs().year(),
    month: dayjs().month(),
    date: dayjs().date(),
    days: dayjs().daysInMonth(),
    firstDayDayOfWeek: dayjs(`${dayjs().year()}-${dayjs().month() + 1}-1`).day(),
    selectedDate: dayjs(),
  });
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
    Promise.all([getUserBalance(), getLocations()])
      .then((result) => {
        const orderedLocations = orderBy(result[1].data, 'orderIndex').map((l) => {
          const rooms = [];
          l.rooms.forEach((r) => {
            if (!r.isMain && !r.linkedRoomId) {
              rooms.push(r);
            } else if (r.isMain && r.linkedRoomId) {
              const childRoom = l.rooms.find((cr) => !cr.isMain && cr.linkedRoomId === r.id);
              rooms.push(r);
              rooms.push(childRoom);
            }
          });

          return { ...l, rooms, sum: result[0].data.find((b) => b.location.id === l.id)?.sum };
        });
        setLocations(orderedLocations);
        if (orderedLocations[0]?.id) {
          const timeOpt = getLocationTimeOptions(orderedLocations[0].timeFrom, orderedLocations[0].timeTo);
          setLocationTimeOptions(timeOpt);
          setOriginalLocationTimeOptions(timeOpt);
          const dateString = getProperDateString(calendarPicker.year, calendarPicker.month + 1, calendarPicker.date);
          Promise.all([getBookingsBusy({ dateString, location: orderedLocations[0]?.id }),
            getBookingsUser({ dateString, location: orderedLocations[0]?.id })])
            .then((res) => {
              setBookings(res[0].data);
              setUserBookings(res[1].data);
              setIsLoading(false);
              setSelectedLocation(orderedLocations[0]);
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
    const slotsRes = await getBookingsUser({ dateString, location: selectedLocation.id });
    const userSlotRes = await getBookingsBusy({ dateString, location: selectedLocation.id });
    const book = [...slotsRes.data, ...userSlotRes.data];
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

    Promise.all([getBookingsBusy({ dateString, location: newLocation.id }), getBookingsUser({ dateString, location: newLocation.id })])
      .then((res) => {
        setBookings(res[0].data);
        setUserBookings(res[1].data);
        setIsLoading(false);
        setSelectedLocation(newLocation);
      });
  };

  const onSelectDate = (selectedDay) => {
    setIsLoading(true);
    const dateString = getProperDateString(calendarPicker.year, calendarPicker.month + 1, selectedDay);
    const newDate = dayjs(dateString);
    Promise.all([getBookingsBusy({ dateString, location: selectedLocation?.id }), getBookingsUser({ dateString, location: selectedLocation?.id })])
      .then((res) => {
        setBookings(res[0].data);
        setUserBookings(res[1].data);
        setIsLoading(false);
        setCalendarPicker({ ...calendarPicker, selectedDate: newDate });
        setSelectedDaysAndRooms([]);
      });
  };

  const onSelectToday = () => {
    setIsLoading(true);
    const dateString = getProperDateString(dayjs().year(), dayjs().month() + 1, dayjs().date());
    Promise.all([getBookingsBusy({ dateString, location: selectedLocation?.id }), getBookingsUser({ dateString, location: selectedLocation?.id })])
      .then((res) => {
        setBookings(res[0].data);
        setUserBookings(res[1].data);
        setIsLoading(false);
        setCalendarPicker({
          year: dayjs().year(),
          month: dayjs().month(),
          date: dayjs().date(),
          days: dayjs().daysInMonth(),
          firstDayDayOfWeek: dayjs(`${dayjs().year()}-${dayjs().month() + 1}-1`).day(),
          selectedDate: dayjs(),
        });
        setSelectedDaysAndRooms([]);
      });
  };

  const onSelectBooking = async (booking) => {
    setSelectedBooking({
      dateString: calendarPicker.selectedDate.format('YYYY-MM-DD'),
      date: calendarPicker.selectedDate,
      selectedDaysAndRooms: [booking],
      isEdit: true,
      isAuditorium: booking.room.type === 'auditorium',
      isMultipleRooms: false,
    });
    setLocationTimeOptions(parseEmptyTimeSlots(originalLocationTimeOptions, [...bookings, ...userBookings], booking.room.id, booking.time));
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
    const isAuditorium = !!selectedDaysAndRooms.find((o) => o.room.type === 'auditorium');
    const isMultipleRooms = selectedDaysAndRooms.length > 1;
    let isAllAuditorium = true;
    selectedDaysAndRooms.forEach((r) => {
      if (r.room.type !== 'auditorium') {
        isAllAuditorium = false;
      }
    });
    setSelectedBooking({
      dateString: calendarPicker.selectedDate.format('YYYY-MM-DD'),
      date: calendarPicker.selectedDate,
      selectedDaysAndRooms,
      isEdit: false,
      isAuditorium,
      isMultipleRooms,
      isAllAuditorium,
    });
  };

  const onCancelBooking = () => {
    setSelectedBooking(null);
  };

  const parseBookingSave = (newBookingObj, arrayToSave, isEdit) => {
    const id = isEdit ? newBookingObj.editBooking_id : newBookingObj.newBooking_id;
    const savedObj = arrayToSave.find((o) => (isEdit ? o.editBooking_id === id : o.newBooking_id === id));
    const returnObj = {
      id,
      time: savedObj.time,
      cost: savedObj.cost,
      clientComment: savedObj.clientComment,
      type: savedObj.type,
      room: selectedLocation.rooms.find((r) => r.id === savedObj.room_id),
      isAuditorium: savedObj.isAuditorium,
      dateEnd: savedObj.dateEnd ? dayjs(savedObj.dateEnd) : null,
      parentBooking: savedObj.parentBooking_id,
      isReserve: savedObj.isReserve,
      dateString: savedObj.dateString,
      date: savedObj.dateString,
      isWasRegular: savedObj.isWasRegular,
    };
    return returnObj;
  };

  const onDeleteBooking = async () => {
    setIsLoading(true);
    const moveAll = document.getElementById('form-move')?.checked || null;
    const bookingsToDel = [];
    if (moveAll) {
      const futureBookinsRes = await getWeeklyBookings({
        parentBooking: selectedBooking.selectedDaysAndRooms[0].parentBooking, pageSize: 30, date: selectedBooking.date.format('YYYY-MM-DD'),
      });
      futureBookinsRes.data.forEach((b) => {
        if (dayjs(b.dateString).isAfter(selectedBooking.date) || dayjs(b.dateString).isSame(selectedBooking.date, 'd')) {
          bookingsToDel.push(
            {
              editBooking_id: b.id,
              isDeleted: true,
              token: cookies.get('token'),
              changeDate: dayjs().format('YYYY-MM-DD'),
            },
          );
        }
      });
    } else {
      bookingsToDel.push(
        {
          editBooking_id: selectedBooking.selectedDaysAndRooms[0].id,
          isDeleted: true,
          token: cookies.get('token'),
          changeDate: dayjs().format('YYYY-MM-DD'),
        },
      );
    }
    bookingInput(bookingsToDel)
      .then(() => {
        setUserBookings(userBookings.filter((b) => !bookingsToDel.map((book) => book.editBooking_id).includes(b.id)));
        setSelectedBooking(null);
        setSelectedDaysAndRooms([]);
        setIsLoading(false);
      });
  };

  const confirmSave = (bookingsArray) => {
    if (bookingsArray.length > 0) {
      const isEdit = !!bookingsArray[0].editBooking_id;
      bookingInput(bookingsArray)
        .then((result) => {
          let isError = false;
          let bookingsToState = [...userBookings];
          result.forEach((newBookingObj) => {
            const bookingToUpdate = parseBookingSave(newBookingObj, bookingsArray, isEdit);
            if (!newBookingObj.existingBookingId) {
              if (calendarPicker.selectedDate.format('YYYY-MM-DD') === newBookingObj.dateString) {
                if (isEdit) {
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
          setUserBookings(bookingsToState);
          setSelectedBooking(null);
          setSelectedDaysAndRooms([]);
          setIsLoading(false);
          setIsShowError(isError);
          setIsShowSuccess(!isError);
          setBookingsToSave({ empty: [], busy: [] });
        });
    } else {
      setSelectedBooking(null);
      setSelectedDaysAndRooms([]);
      setIsLoading(false);
      setIsShowError(false);
      setIsShowSuccess(false);
      setBookingsToSave({ empty: [], busy: [] });
    }
  };

  const onSaveBooking = (isReserve) => {
    setIsLoading(true);

    const user_id = cookies.get('userId');
    const date = document.getElementById('form-date')?.value || null; // 2023-08-02
    const clientComment = document.getElementById('form-comment')?.value || null;
    const dateEnd = document.getElementById('form-dateEnd')?.value || null;
    const isAuditorium = !document.getElementById('form-isAuditorium')?.checked && selectedBooking.isAuditorium;
    const moveAll = document.getElementById('form-move')?.checked || null;

    // Обычная бронь, создание/редактирование, зал/кабинет, одно/несколько
    if ((!dateEnd && !moveAll) || (dateEnd && !moveAll && selectedBooking.isEdit)) {
      const bookingsArray = [];
      selectedBooking.selectedDaysAndRooms.forEach((obj) => {
        const roomCost = document.getElementById(`form-cost-${obj.id}`).value || null;
        const roomTime = document.getElementById(`form-time-${obj.id}`).value || null;
        let roomId = document.getElementById(`form-room-${obj.id}`).value || null;

        let type = 'room';
        if (!selectedBooking.isEdit) {
          if (selectedBooking.isMultipleRooms && !selectedBooking.isAllAuditorium) {
            type = 'room';
          } else {
            type = obj.room.type === 'auditorium' && isAuditorium ? 'group' : 'room';
          }
        } else if (selectedBooking.selectedDaysAndRooms[0].type === 'group') {
          type = 'group';
        } else {
          type = 'room';
        }

        // let room = null;
        locations.forEach((l) => {
          const innerRoom = l.rooms.find((r) => r.id === roomId);
          if (innerRoom) {
            // room = innerRoom;
            if (innerRoom.linkedRoomId && !innerRoom.isMain && type === 'group') {
              roomId = innerRoom.linkedRoomId;
            }
          }
        });

        const bookingObj = {
          isReserve: obj.isReserve || isReserve,
          date,
          dateString: date,
          time: roomTime,
          user_id,
          cost: roomCost,
          room_id: roomId,
          token: cookies.get('token'),
          changeDate: dayjs().format('YYYY-MM-DD'),
          clientComment,
          type,
          editBooking_id: selectedBooking.isEdit ? obj.id : null,
          newBooking_id: selectedBooking.isEdit ? null : obj.id,
          isAuditorium,
          dateEnd: null,
          parentBooking_id: null,
          isWasRegular: !!selectedBooking.selectedDaysAndRooms[0].parentBooking,
        };

        bookingsArray.push(bookingObj);
      });

      bookingInput(bookingsArray)
        .then((result) => {
          let isError = false;
          let bookingsToState = [...userBookings];
          const emptyBookings = [];
          const busyBookings = [];
          result.forEach((newBookingObj) => {
            const bookingToUpdate = parseBookingSave(newBookingObj, bookingsArray, selectedBooking.isEdit);
            if (!newBookingObj.existingBookingId && !(newBookingObj.existingLinkedBookingId && (newBookingObj.type === 'group' || newBookingObj.existingLinkedBookingType === 'group'))) {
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
              busyBookings.push(bookingsArray.find((ba) => (selectedBooking.isEdit ? ba.editBooking_id : ba.newBooking_id) === bookingToUpdate.id));
              isError = true;
            }
          });
          setBookingsToSave({
            empty: emptyBookings,
            busy: busyBookings,
          });
          setUserBookings(bookingsToState);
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
        while (dateEndCalc.diff(dateStartCalc, 'd') >= 0 && safeCount < 100) {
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
          .then(async (res) => {
            const type = selectedBooking.selectedDaysAndRooms[0].room.type === 'auditorium' && isAuditorium ? 'group' : 'room';
            let linkedRoomId = null;
            locations.forEach((l) => {
              const innerRoom = l.rooms.find((r) => r.id === roomId);
              if (innerRoom) {
              // room = innerRoom;
                if (innerRoom.linkedRoomId && innerRoom.isMain && type === 'group') {
                  linkedRoomId = innerRoom.linkedRoomId;
                }
              }
            });

            const existBookings = [...res.data];
            if (linkedRoomId) {
              const linkRes = await getWeeklyBookings({
                dateStringArray: dateStringArray.join(','), room: linkedRoomId, time, pageSize: 60,
              });
              existBookings.push(...linkRes.data);
            }
            const bookingsArray = [];
            const busyDays = [];
            dateStringArray.forEach((dateString) => {
              const existingBooking = existBookings.find((b) => b.dateString === dateString && b.time === time);
              const bookObj = {
                dateEnd,
                dateString,
                date: dayjs(dateString).format('YYYY-MM-DD'),
                time,
                user_id,
                cost,
                room_id: roomId,
                token: cookies.get('token'),
                changeDate: dayjs().format('YYYY-MM-DD'),
                clientComment,
                type,
                newBooking_id: dateString === date ? selectedBooking.selectedDaysAndRooms[0].id : getNewId(),
                parentBooking_id: selectedBooking.selectedDaysAndRooms[0].id,
                isAuditorium: false,
                isReserve,
              };
              if (!existingBooking) {
                bookingsArray.push(bookObj);
              } else {
                busyDays.push(bookObj);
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
              parentBooking: selectedBooking.selectedDaysAndRooms[0].parentBooking, pageSize: 30, date,
            }),
          ])
            .then(async (results) => {
              const type = selectedBooking.selectedDaysAndRooms[0].room.type === 'auditorium' && isAuditorium ? 'group' : 'room';
              let linkedRoomId = null;
              locations.forEach((l) => {
                const innerRoom = l.rooms.find((r) => r.id === roomId);
                if (innerRoom) {
                // room = innerRoom;
                  if (innerRoom.linkedRoomId && innerRoom.isMain && type === 'group') {
                    linkedRoomId = innerRoom.linkedRoomId;
                  }
                }
              });

              const existBookings = [...results[0].data];
              if (linkedRoomId) {
                const linkRes = await getWeeklyBookings({
                  dateStringArray: dateStringArray.join(','), room: linkedRoomId, time, pageSize: 60,
                });
                existBookings.push(...linkRes.data);
              }
              const bookingsArray = [];
              const busyDays = [];
              dateStringArray.forEach((dateString) => {
                const existingBooking = existBookings.find((b) => b.dateString === dateString && b.time === time);
                const bookingToMove = results[1].data.find((b) => dayjs(b.dateString).add(dateDiff, 'd').format('YYYY-MM-DD') === dateString);
                if (bookingToMove) {
                  const bookObj = {
                    editBooking_id: bookingToMove.id,
                    dateString,
                    cost,
                    date: dayjs(dateString).format('YYYY-MM-DD'),
                    time,
                    user_id,
                    clientComment,
                    room_id: roomId,
                    dateEnd: dateEndCalc.format('YYYY-MM-DD'),
                    type: bookingToMove.type,
                    parentBooking_id: selectedBooking.selectedDaysAndRooms[0].id,
                    isReserve: bookingToMove.isReserve,
                    token: cookies.get('token'),
                  };
                  if (!existingBooking || existingBooking.id === bookingToMove.id) {
                    bookingsArray.push(bookObj);
                  } else {
                    busyDays.push(bookObj);
                  }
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

  const onBookReserve = () => {
    setIsLoading(true);
    bookingInput({
      editBooking_id: selectedBooking.selectedDaysAndRooms[0].id,
      isReserve: false,
      token: cookies.get('token'),
    })
      .then(() => {
        setUserBookings(userBookings.map((b) => (b.id === selectedBooking.selectedDaysAndRooms[0].id ? ({ ...b, isReserve: false }) : b)));
        setSelectedBooking(null);
        setSelectedDaysAndRooms([]);
        setIsLoading(false);
      });
  };

  let rooms = [];
  if (selectedLocation && selectedBooking) {
    if (selectedBooking.selectedDaysAndRooms[0].type === 'group') {
      rooms = selectedLocation.rooms.filter((r) => r.type === 'auditorium' || r.id === selectedBooking.selectedDaysAndRooms[0].room.id);
    } else {
      rooms = selectedLocation.rooms;
    }
  }

  return (
    <>
      <BookingClientPage
        calendarPicker={calendarPicker}
        onChangeMonth={onChangeMonth}
        selectedLocation={selectedLocation}
        locations={locations}
        onSelectLocation={onSelectLocation}
        onSelectDate={onSelectDate}
        bookings={bookings}
        userBookings={userBookings}
        isLoading={isLoading}
        onSelectBooking={onSelectBooking}
        selectedDaysAndRooms={selectedDaysAndRooms}
        onSelectDaysAndRooms={onSelectDaysAndRooms}
        onBookClick={onBookClick}
        onSelectToday={onSelectToday}
      />
      {isLoading && <Loader />}
      {selectedBooking && (
      <BookingModal
        booking={selectedBooking}
        onSaveBooking={onSaveBooking}
        onCancelBooking={onCancelBooking}
        rooms={rooms}
        locationTimeOptions={locationTimeOptions}
        onDeleteBooking={onDeleteBooking}
        getEmptySlots={getEmptySlots}
        onBookReserve={onBookReserve}
      />
      )}
      {isShowError && (
      <BookingAlternativesModal
        onCloseAlternativesModal={() => { setIsShowError(false); setBookingsToSave({ empty: [], busy: [] }); }}
        onSaveAlternativesModal={(saveArray) => confirmSave(saveArray)}
        bookingsToSave={bookingsToSave}
        selectedLocation={selectedLocation}
      />
      )}
      <Notification isSuccess={isShowSuccess} handleClose={setIsShowSuccess} />
    </>
  );
}


export default BookingClientModule;
