import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { config } from '../../utils/config';
import HomeDesktop from './Desktop/HomeDesktop';
import { getBookings, newBooking, getLocations } from '../../utils/http';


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

  if (isMobile) {
    return <div />;
  }
  return (
    <HomeDesktop
      calendarPicker={calendarPicker}
      onChangeMonth={onChangeMonth}
      selectedLocation={selectedLocation}
      locations={locations}
      onSelectLocation={onSelectLocation}
      onSelectDate={onSelectDate}
      bookings={bookings}
      isLoading={isLoading}
    />
  );
}


export default HomeModule;
