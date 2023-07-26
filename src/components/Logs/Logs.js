import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { get } from 'lodash';
import { withRouter } from 'react-router';
import dayjs from 'dayjs';
import getRole from '../../utils/getRole';
import LogsPage from './LogsPage';
import { getUserBalance, getUserActivity, getLocations } from '../../utils/http';
import { routes } from '../../utils/routes';


function Logs({ history }) {
  const [isLoading, setIsLoading] = useState(true);
  const [locations, setLocations] = useState([]);
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [activities, setActivity] = useState([]);
  const [selectedLocationId, setSelectedLocationId] = useState(null);
  const [paginationTotal, setPaginationTotal] = useState(1);
  const [paginationCurrent, setPaginationCurrent] = useState(1);
  const [isShowFilter, setIsShowFilter] = useState(false);

  useEffect(() => {
    const pathname = get(history, 'location.pathname', '');
    if (pathname === routes.logs && getRole() === 'manager') {
      setIsShowFilter(true);
    }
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

  const onPaginationClick = (paginationValue) => {
    if (paginationValue === 'left') {
      console.log('left');
    }
    if (paginationValue === 'right') {
      console.log('right');
    }
    console.log(paginationValue);
  };

  return (
    <LogsPage
      locations={locations}
      selectedLocationId={selectedLocationId}
      selectedDate={selectedDate}
      activities={activities}
      onChageMonth={onChageMonth}
      onChangeLocation={onChangeLocation}
      isShowFilter={isShowFilter}
      onPaginationClick={onPaginationClick}
      paginationTotal={paginationTotal}
      paginationCurrent={paginationCurrent}
    />
  );
}


Logs.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(Logs);
