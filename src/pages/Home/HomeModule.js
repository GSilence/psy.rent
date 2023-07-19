import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { config } from '../../utils/config';
import HomeDesktop from './Desktop/HomeDesktop';
import BookingModal from './Desktop/components/BookingModal/BookingModal';
import {
  getBookings, newBooking, getLocations, getUsers,
} from '../../utils/http';


function HomeModule() {
  const [isMobile] = useState(window.innerWidth <= config.mobileWidth);
  const [isLoading, setIsLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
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

  useEffect(() => {
    getLocations()
      .then((results) => {
        setLocations(results.data);
        if (results.data[0]?.id) {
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
          setSelectedBooking(booking);
          setIsLoading(false);
        });
    } else {
      setSelectedBooking(booking);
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
      usersRes = await getUsers().data;
      setIsLoading(false);
    }
    setUsers(usersRes);
    setSelectedBooking({
      dateString: calendarPicker.selectedDate.format('YYYY-MM-DD'),
      date: calendarPicker.selectedDate,
      selectedDaysAndRooms,
      isAuditorium,
      isMultipleRooms,
    });
  };

  const onSaveBooking = () => {
    const user_id = document.getElementById('form-user')?.value || null;
    const cost = document.getElementById('form-cost')?.value || null;
    const comment = document.getElementById('form-comment')?.value || null;
    const dateEnd = document.getElementById('form-dateEnd')?.value || null;
    setIsLoading(true);
    newBooking({
      room_id: selectedDaysAndRooms[0].room.id,
      type: 'normal',
      time: selectedBooking.time,
      dateString: selectedBooking.dateString,
      date: selectedBooking.date,
      cost,
      costOriginal: selectedDaysAndRooms[0].room.cost,
      user_id,
      author_id: '',
      createDate: dayjs(),
      comment,
      dateEnd,
    })
      .then((res) => {
        if (res.id && !res.isError) {
          setBookings([...bookings, res]);
          setSelectedBooking(null);
          setSelectedDaysAndRooms([]);
        }
      });
  };

  const onCancelBooking = () => {
    setSelectedBooking(null);
  };

  const onReservBooking = () => {

  };

  if (isMobile) {
    return <div />;
  }
  return (
    <>
      <HomeDesktop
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
        onReservBooking={onReservBooking}
        users={users}
      />
      )}
    </>
  );
}


export default HomeModule;
