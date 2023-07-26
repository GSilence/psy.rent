import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import Logs from '../../components/Logs/Logs';
import { getUserActivity, getLocations } from '../../utils/http';


function PaymentModule() {
  const [isLoading, setIsLoading] = useState(true);
  const [locations, setLocations] = useState([]);
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [activities, setActivity] = useState([]);
  const [selectedLocationId, setSelectedLocationId] = useState(null);

  useEffect(() => {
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
      <Logs
        locations={locations}
        selectedLocationId={selectedLocationId}
        selectedDate={selectedDate}
        activities={activities}
        onChageMonth={onChageMonth}
        onChangeLocation={onChangeLocation}
        isShowFilter={false}
      />
    </>
  );
}


export default PaymentModule;
