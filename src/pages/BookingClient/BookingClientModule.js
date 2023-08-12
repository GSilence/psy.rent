
import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import Cookies from 'universal-cookie';
import BookingClientPage from './BookingClientPage';
import {
  getBookings, getLocations, bookingInput, getUserBalance, getBookingsBusy, getBookingsUser,
} from '../../utils/http';
import Loader from '../../components/Loader/Loader';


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
  const [calendarPicker, setCalendarPicker] = useState({
    year: dayjs().year(),
    month: dayjs().month(),
    date: dayjs().date(),
    days: dayjs().daysInMonth(),
    firstDayDayOfWeek: dayjs(`${dayjs().year()}-${dayjs().month() + 1}-1`).day(),
    selectedDate: dayjs(),
  });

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
        const fullLocations = [];
        result[1].data.forEach((loc) => {
          fullLocations.push({
            ...loc,
            sum: result[0].data.find((b) => b.location.id === loc.id)?.sum,
          });
        });
        console.log(result);
        setLocations(fullLocations);
        if (fullLocations[0]?.id) {
          const timeOpt = getLocationTimeOptions(fullLocations[0].timeFrom, fullLocations[0].timeTo);
          setLocationTimeOptions(timeOpt);
          setOriginalLocationTimeOptions(timeOpt);
          const dateString = getProperDateString(calendarPicker.year, calendarPicker.month + 1, calendarPicker.date);
          Promise.all([getBookingsBusy({ dateString, location: fullLocations[0]?.id }),
            getBookingsUser({ dateString, location: fullLocations[0]?.id })])
            .then((res) => {
              setBookings(res[0].data);
              setUserBookings(res[1].data);
              setIsLoading(false);
              setSelectedLocation(fullLocations[0]);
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

  const onSelectToday = () => {
    setIsLoading(true);
    const dateString = getProperDateString(dayjs().year(), dayjs().month() + 1, dayjs().date());
    getBookings({ dateString, location: selectedLocation?.id })
      .then((res) => {
        setBookings(res.data);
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
        // onSelectBooking={onSelectBooking}
        selectedDaysAndRooms={selectedDaysAndRooms}
        // onSelectDaysAndRooms={onSelectDaysAndRooms}
        // onBookClick={onBookClick}
        onSelectToday={onSelectToday}
      />
      {isLoading && <Loader />}
    </>
  );
}


export default BookingClientModule;
