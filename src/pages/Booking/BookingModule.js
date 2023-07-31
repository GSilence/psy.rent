/* eslint-disable no-nested-ternary */
import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import Cookies from 'universal-cookie';
import BookingPage from './BookingPage';
import BookingModal from './components/BookingModal';
import {
  getBookings, newBooking, getLocations, getUsers, deleteBooking, getWeeklyBookings,
} from '../../utils/http';
import Loader from '../../components/Loader/Loader';


const cookies = new Cookies();
function BookingModule() {
  const [isLoading, setIsLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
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
          setLocationTimeOptions(getLocationTimeOptions(results.data[0].timeFrom, results.data[0].timeTo));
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
      });
  };

  const onSelectBooking = (booking) => {
    if (users.length === 0) {
      setIsLoading(true);
      getUsers()
        .then((res) => {
          setUsers(res.data);
          setSelectedBooking({
            dateString: calendarPicker.selectedDate.format('YYYY-MM-DD'),
            date: calendarPicker.selectedDate,
            isAuditorium: booking.room.type === 'auditorium',
            isMultipleRooms: false,
            selectedDaysAndRooms: [booking],
            isEdit: true,
          });
          setIsLoading(false);
        });
    } else {
      setSelectedBooking({
        dateString: calendarPicker.selectedDate.format('YYYY-MM-DD'),
        date: calendarPicker.selectedDate,
        isAuditorium: booking.room.type === 'auditorium',
        isMultipleRooms: false,
        selectedDaysAndRooms: [booking],
        isEdit: true,
      });
    }
  };

  const onSelectDaysAndRooms = (obj) => {
    if (obj.isAdd) {
      setSelectedDaysAndRooms([...selectedDaysAndRooms, obj]);
    }
    if (!obj.isAdd) {
      setSelectedDaysAndRooms(selectedDaysAndRooms.filter((e) => !(e.room.id === obj.room.id && obj.time === e.time)));
    }
  };

  const onBookClick = async () => {
    const isAuditorium = !!selectedDaysAndRooms.find((o) => o.room.type === 'auditorium');
    const isMultipleRooms = selectedDaysAndRooms.length > 1;
    let usersRes = users;
    if (users.length === 0) {
      setIsLoading(true);
      const res = await getUsers();
      usersRes = res.data;
      setIsLoading(false);
    }
    setUsers(usersRes);
    setSelectedBooking({
      dateString: calendarPicker.selectedDate.format('YYYY-MM-DD'),
      date: calendarPicker.selectedDate,
      isAuditorium,
      isMultipleRooms,
      selectedDaysAndRooms,
    });
  };

  const onSaveBooking = (isReserve) => {
    setIsLoading(true);
    const id = document.getElementById('form-id')?.value || null;
    const user_id = document.getElementById('form-user')?.value || null;
    const cost = document.getElementById('form-cost')?.value || null;
    const comment = document.getElementById('form-comment')?.value || null;
    const dateEnd = document.getElementById('form-dateEnd')?.value || null;
    const date = document.getElementById('form-date')?.value || null;
    const time = document.getElementById('form-time')?.value || null;
    const moveAll = document.getElementById('form-move')?.checked || null;
    let room = document.getElementById('form-room')?.value || null;
    if (room) {
      room = selectedLocation.rooms.find((r) => r.id === room);
    }

    // новая бронь сразу нескольких помещений
    if (selectedBooking.isMultipleRooms) {
      const bookingsArray = [];
      selectedBooking.selectedDaysAndRooms.forEach((obj) => {
        const roomCost = document.getElementById(`form-cost-${obj.room.id}-${obj.time}`).value || null;
        bookingsArray.push({
          room_id: obj.room.id,
          type: obj.room.type === 'auditorium' ? 'group' : 'normal',
          time: obj.time,
          cost: roomCost,
          dateString: selectedBooking.dateString,
          date: selectedBooking.date,
          user_id,
          token: cookies.get('token'),
          createDate: dayjs().format('YYYY-MM-DD'),
        });
      });
      newBooking(bookingsArray)
        .then((result) => {
          let isError = false;
          const bookingsToAdd = [];
          result.forEach((newBookingObj) => {
            if (!newBookingObj.isError) {
              bookingsToAdd.push(newBookingObj);
            } else {
              isError = true;
            }
          });
          setBookings([...bookings, ...bookingsToAdd]);
          setSelectedBooking(null);
          setSelectedDaysAndRooms([]);
          setIsLoading(false);
        });
    } else {
      // Объект для бронирования/переноса одной брони
      const bookingObj = {
        id,
        room_id: selectedBooking.selectedDaysAndRooms[0].room?.id,
        time,
        dateString: date,
        date,
        cost,
        user_id,
        token: cookies.get('token'),
        createDate: id ? undefined : dayjs().format('YYYY-MM-DD'),
        changeDate: dayjs().format('YYYY-MM-DD'),
        comment,
        isEdit: !!id,
        editStatus: '',
        parentBooking_id: selectedBooking.parentBooking,
      };

      // Создание и редактирование ЗАЛА
      if (selectedBooking.isAuditorium) {
        const bookingToSave = {
          ...bookingObj,
          type: 'group',
        };
        newBooking(bookingToSave)
          .then((result) => {
            let isError = false;
            result.forEach((newBookingObj) => {
              if (!newBookingObj.isError && newBookingObj.editStatus !== 'error') {
                setBookings(id ? bookings.map((b) => (b.id === id ? newBookingObj : b)) : [...bookings, newBookingObj]);
              } else {
                isError = true;
              }
            });
            setSelectedBooking(null);
            setSelectedDaysAndRooms([]);
            setIsLoading(false);
          });
      } else {
        const bookingToSave = {
          ...bookingObj,
          type: selectedBooking.type || (isReserve ? 'reserv' : dateEnd ? 'regular' : 'normal'),
          dateEnd,
        };
        // если обычная разовая бронь (и создание, и редактирование)
        if (!bookingToSave.dateEnd) {
          newBooking(bookingToSave)
            .then((result) => {
              let isError = false;
              result.forEach((newBookingObj) => {
                if (!newBookingObj.isError && newBookingObj.editStatus !== 'error') {
                  if (calendarPicker.selectedDate.format('YYYY-MM-DD') === bookingToSave.dateString) {
                    setBookings(id ? bookings.map((b) => (b.id === id ? newBookingObj : b)) : [...bookings, newBookingObj]);
                  } else if (calendarPicker.selectedDate.format('YYYY-MM-DD') !== bookingToSave.dateString && id) {
                    setBookings(bookings.filter((b) => b.id !== id));
                  }
                } else {
                  isError = true;
                }
              });
              setSelectedBooking(null);
              setSelectedDaysAndRooms([]);
              setIsLoading(false);
            });
        } else if (!id) {
          // создание новой недельной
          const dateStringArray = [];
          let dateStartCalc = dayjs(bookingToSave.date).add(7, 'd');
          const dateEndCalc = dayjs(bookingToSave.dateEnd);
          let safeCount = 0;
          while (dateEndCalc.diff(dateStartCalc) >= 0 && safeCount < 100) {
            dateStringArray.push(dateStartCalc.format('YYYY-MM-DD'));
            dateStartCalc = dateStartCalc.add(7, 'd');
            safeCount += 1;
          }
          getWeeklyBookings({
            dateStringArray: dateStringArray.join(','), room: bookingObj.room_id, time: bookingObj.time, pageSize: 60,
          })
            .then((res) => {
              let arrayToSave = [];
              dateStringArray.forEach((dateString) => {
                const existingBooking = res.data.find((b) => b.dateString === dateString && b.time === bookingToSave.time);
                if (!existingBooking) {
                  arrayToSave.push({
                    ...bookingToSave,
                    dateString,
                    date: dayjs(dateString).format('YYYY-MM-DD'),
                  });
                }
              });
              newBooking(bookingToSave)
                .then((result) => {
                  let isError = false;
                  if (!result[0].isError && result[0].editStatus !== 'error') {
                    setBookings([...bookings, result[0]]);
                    arrayToSave = arrayToSave.map((e) => ({ ...e, parentBooking_id: result[0].id }));
                    newBooking(arrayToSave)
                      .then((saveArrayRes) => {
                        let isErrorArray = false;
                        const arrayToAdd = [];
                        saveArrayRes.forEach((newBookingArrayObj) => {
                          if (!newBookingArrayObj.isError && newBookingArrayObj.editStatus !== 'error') {
                            arrayToAdd.push(newBookingArrayObj);
                          } else {
                            isErrorArray = true;
                          }
                        });
                        setBookings([...bookings, ...arrayToAdd]);
                        setSelectedBooking(null);
                        setSelectedDaysAndRooms([]);
                        setIsLoading(false);
                      });
                  } else {
                    isError = true;
                  }
                  setSelectedBooking(null);
                  setSelectedDaysAndRooms([]);
                  setIsLoading(false);
                });
              setIsLoading(false);
            });
        } else if (moveAll) {
          // редактируем недельную. Переносим все
          const dateStringArray = [];
          const dateDiff = dayjs(bookingToSave.date).startOf('d').diff(selectedBooking.date.startOf('d'), 'd');
          let dateStartCalc = dayjs(bookingToSave.date);
          const dateEndCalc = dayjs(bookingToSave.dateEnd).add(dateDiff, 'd');
          let safeCount = 0;
          while (dateEndCalc.diff(dateStartCalc) >= 0 && safeCount < 100) {
            dateStringArray.push(dateStartCalc.format('YYYY-MM-DD'));
            dateStartCalc = dateStartCalc.add(7, 'd');
            safeCount += 1;
          }
          Promise.all([
            getWeeklyBookings({
              dateStringArray: dateStringArray.join(','), room: bookingToSave.room_id, time: bookingToSave.time, pageSize: 60,
            }),
            getWeeklyBookings({
              parentBooking: bookingToSave.parentBooking_id, pageSize: 60,
            }),
          ])
            .then((results) => {
              const bookingsToMove = [bookingToSave, ...results[1].data];
              const arrayToSave = [];
              dateStringArray.forEach((dateString) => {
                const existingBooking = results[0].data.find((b) => b.dateString === dateString && b.time === bookingToSave.time);
                if (!existingBooking) {
                  const bookingToMove = bookingsToMove.find((b) => dayjs(b.dateString).add(dateDiff, 'd').format('YYYY-MM-DD') === dateString);
                  arrayToSave.push({
                    id: bookingToMove.id,
                    dateString,
                    cost,
                    date: dayjs(dateString).format('YYYY-MM-DD'),
                    time: bookingToSave.time,
                  });
                }
              });
              newBooking(arrayToSave)
                .then((saveArrayRes) => {
                  let isErrorArray = false;
                  const updateStateArray = [];
                  saveArrayRes.forEach((newBookingArrayObj) => {
                    if (!newBookingArrayObj.isError && newBookingArrayObj.editStatus !== 'error') {
                      updateStateArray.push(newBookingArrayObj);
                    } else {
                      isErrorArray = true;
                    }
                  });
                  setBookings(bookings.map((b) => {
                    const booking = updateStateArray.find((u) => u.id === b.id);
                    if (booking) {
                      return booking;
                    }
                    return b;
                  }));
                  setSelectedBooking(null);
                  setSelectedDaysAndRooms([]);
                  setIsLoading(false);
                });
            });
        } else {
          // редактируем недельную. Переносим только одну
          newBooking({
            ...bookingToSave,
            type: isReserve ? 'reserv' : 'normal',
            dateEnd: null,
            parentBooking_id: null,
          })
            .then((result) => {
              let isError = false;
              result.forEach((newBookingObj) => {
                if (!newBookingObj.isError && newBookingObj.editStatus !== 'error') {
                  setBookings(bookings.map((b) => (b.id === id ? newBookingObj : b)));
                } else {
                  isError = true;
                }
              });
              setSelectedBooking(null);
              setSelectedDaysAndRooms([]);
              setIsLoading(false);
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
    const id = document.getElementById('form-id')?.value || null;
    deleteBooking({ id, isDeleted: true })
      .then(() => {
        setBookings(bookings.filter((b) => b.id !== id));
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
      />
      )}
      {isLoading && <Loader />}
    </>
  );
}


export default BookingModule;
