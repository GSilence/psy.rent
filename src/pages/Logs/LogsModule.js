import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import getRole from '../../utils/getRole';
import LogsPageClient from './LogsPageClient';
import LogsPageManager from './LogsPageManager';
import { getUserBalance, getUserActivity } from '../../utils/http';


function LogsModule() {
  const [isLoading, setIsLoading] = useState(true);
  const [locations, setLocations] = useState([]);
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [activities, setActivity] = useState([]);
  const [selectedLocationId, setSelectedLocationId] = useState(null);

  useEffect(() => {
    if (getRole() === 'client') {
      getUserBalance()
        .then((results) => {
          setLocations(results.data);
          const location = results.data[0]?.id;
          if (location) {
            const monthYear = dayjs().format('YYYY-MM');
            getUserActivity({ monthYear, location })
              .then((res) => {
                setSelectedLocationId(location);
                setActivity(res.data[0] || []);
                setSelectedDate(dayjs());
                setIsLoading(false);
              });
          }
        });
    }
    if (getRole() === 'manager') {
      setIsLoading(false);
    }
  }, []);

  const onChageMonth = (newDate) => {
    setIsLoading(true);
    const monthYear = newDate.format('YYYY-MM');
    getUserActivity({ monthYear, location: selectedLocationId })
      .then((res) => {
        setActivity(res.data[0] || []);
        setSelectedDate(newDate);
        setIsLoading(false);
      });
  };

  const onChangeLocation = (newLocationId) => {
    setIsLoading(true);
    const monthYear = selectedDate.format('YYYY-MM');
    getUserActivity({ monthYear, location: newLocationId })
      .then((res) => {
        setActivity(res.data[0] || []);
        setSelectedLocationId(newLocationId);
        setIsLoading(false);
      });
  };
  console.log(locations, 'locations');
  return (
    <>
      {getRole() === 'client' && (
      <LogsPageClient
        locations={locations}
        selectedLocationId={selectedLocationId}
        selectedDate={selectedDate}
        activities={activities}
        onChageMonth={onChageMonth}
        onChangeLocation={onChangeLocation}
      />
      )}
      {getRole() === 'manager' && (
      <LogsPageManager />
      )}
    </>
  );
}


export default LogsModule;
