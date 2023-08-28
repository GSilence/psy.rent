import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { get, orderBy } from 'lodash';
import { withRouter } from 'react-router';
import dayjs from 'dayjs';
import getRole from '../../utils/getRole';
import LogsPage from './LogsPage';
import { getUserBalance, getUserActivity, getLocations } from '../../utils/http';
import { routes } from '../../utils/routes';
import Loader from '../Loader/Loader';


const pageSize = 5;
function Logs({ history }) {
  const [isLoading, setIsLoading] = useState(true);
  const [locations, setLocations] = useState([]);
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [activities, setActivity] = useState([]);
  const [selectedLocationId, setSelectedLocationId] = useState(null);
  const [paginationTotal, setPaginationTotal] = useState(1);
  const [paginationCurrent, setPaginationCurrent] = useState(1);
  const [isShowFilter, setIsShowFilter] = useState(false);

  useEffect(async () => {
    const pathname = get(history, 'location.pathname', '');
    if (pathname === routes.logs && (getRole() === 'manager' || getRole().value === 'admin')) {
      setIsShowFilter(true);
    }
    let newLocations = [];
    if (getRole().value === 'client' || getRole().value === 'specialist') {
      const clientLocations = await getUserBalance();
      newLocations = orderBy(clientLocations.data.filter((l) => l.location.status === 'active').map((l) => ({ ...l.location, ...l })), 'orderIndex');
    }
    if (getRole().value === 'manager' || getRole().value === 'admin') {
      const managerLocations = await getLocations();
      newLocations = orderBy(managerLocations.data.filter((l) => l.status === 'active'), 'orderIndex');
    }
    setLocations(newLocations);
    const location = newLocations[0]?.id;
    if (location) {
      const monthYear = dayjs().format('YYYY-MM');
      getUserActivity({ monthYear, location, pageSize })
        .then((res) => {
          setPaginationTotal(Number((res.tableSize / pageSize).toFixed(0)));
          setSelectedLocationId(location);
          setActivity(res.data || []);
          setSelectedDate(dayjs());
          setIsLoading(false);
        });
    }
    setIsLoading(false);
  }, []);

  const onChageMonth = (newDate) => {
    setIsLoading(true);
    const monthYear = newDate.format('YYYY-MM');
    getUserActivity({ monthYear, location: selectedLocationId, pageSize })
      .then((res) => {
        setPaginationCurrent(1);
        setPaginationTotal(Number((res.tableSize / pageSize).toFixed(0)));
        setActivity(res.data || []);
        setSelectedDate(newDate);
        setIsLoading(false);
      });
  };

  const onChangeLocation = (newLocationId) => {
    setIsLoading(true);
    const monthYear = selectedDate.format('YYYY-MM');
    getUserActivity({ monthYear, location: newLocationId, pageSize })
      .then((res) => {
        setPaginationCurrent(1);
        setPaginationTotal(Number((res.tableSize / pageSize).toFixed(0)));
        setActivity(res.data || []);
        setSelectedLocationId(newLocationId);
        setIsLoading(false);
      });
  };

  const onPaginationClick = (paginationValue) => {
    const monthYear = selectedDate.format('YYYY-MM');
    let newPage = 1;
    if (paginationValue === 'left') {
      newPage = paginationCurrent - 1;
    } else
    if (paginationValue === 'right') {
      newPage = paginationCurrent + 1;
    } else {
      newPage = paginationValue;
    }
    setIsLoading(true);
    getUserActivity({
      monthYear, location: selectedLocationId, pageSize, page: newPage - 1,
    })
      .then((res) => {
        setPaginationCurrent(newPage);
        setPaginationTotal(Number((res.tableSize / pageSize).toFixed(0)));
        setActivity(res.data || []);
        setIsLoading(false);
      });
  };

  return (
    <>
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
      {isLoading && <Loader />}
    </>
  );
}


Logs.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(Logs);
