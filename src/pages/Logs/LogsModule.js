import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import getRole from '../../utils/getRole';
import Logs from '../../components/Logs/Logs';
import { getUserBalance, getUserActivity, getLocations } from '../../utils/http';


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
                setActivity(res.data || []);
                setSelectedDate(dayjs());
                setIsLoading(false);
              });
          }
        });
    }
    if (getRole() === 'manager') {
      getLocations()
        .then((results) => {
          setLocations(results.data);
          const locationId = results.data[0]?.id;
          if (locationId) {
            const monthYear = dayjs().format('YYYY-MM');
            getUserActivity({ monthYear, locationId })
              .then((res) => {
                setSelectedLocationId(locationId);
                setActivity(res.data || []);
                setSelectedDate(dayjs());
                setIsLoading(false);
              });
          }
        });
    }
  }, []);

  const onChageMonth = (newDate) => {
    setIsLoading(true);
    const monthYear = newDate.format('YYYY-MM');
    getUserActivity({ monthYear, location: selectedLocationId })
      .then((res) => {
        setActivity(res.data || []);
        setSelectedDate(newDate);
        setIsLoading(false);
      });
  };

  const onChangeLocation = (newLocationId) => {
    setIsLoading(true);
    const monthYear = selectedDate.format('YYYY-MM');
    getUserActivity({ monthYear, location: newLocationId })
      .then((res) => {
        setActivity(res.data || []);
        setSelectedLocationId(newLocationId);
        setIsLoading(false);
      });
  };

  return (
    <>
      {getRole() === 'client' && (
      <Logs
        locations={locations}
        selectedLocationId={selectedLocationId}
        selectedDate={selectedDate}
        activities={activities}
        onChageMonth={onChageMonth}
        onChangeLocation={onChangeLocation}
        isShowFilter={false}
      />
      )}
      {getRole() === 'manager' && (
      <Logs
        locations={locations}
        selectedLocationId={selectedLocationId}
        selectedDate={selectedDate}
        activities={activities}
        onChageMonth={onChageMonth}
        onChangeLocation={onChangeLocation}
        isShowFilter
      />
      )}
    </>
  );
}


export default LogsModule;
