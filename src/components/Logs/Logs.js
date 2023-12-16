import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { get, orderBy } from 'lodash';
import { withRouter } from 'react-router';
import dayjs from 'dayjs';
import getRole from '../../utils/getRole';
import LogsPage from './LogsPage';
import {
  getUserBalance, getUserActivity, getLocations, getUserActivityAdmin,
} from '../../utils/http';
import { routes } from '../../utils/routes';
import Loader from '../Loader/Loader';
import getTypes from './getTypes';


const pageSize = 30;
function Logs({ history, user }) {
  const [isLoading, setIsLoading] = useState(true);
  const [locations, setLocations] = useState([]);
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [activities, setActivity] = useState([]);
  const [selectedLocationId, setSelectedLocationId] = useState(null);
  const [paginationTotal, setPaginationTotal] = useState(1);
  const [paginationCurrent, setPaginationCurrent] = useState(1);
  const [isShowFilter, setIsShowFilter] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(null);

  const getData = (monthYear, location, filter, page) => {
    if (getRole().value === 'manager' || getRole().value === 'admin') {
      return getUserActivityAdmin({
        monthYear, location: filter === 'system' || filter === 'finance' ? null : location, pageSize, page, types: getTypes(filter), userId: user?.id,
      });
    }
    return getUserActivity({
      monthYear, location: filter === 'system' || filter === 'finance' || !filter ? null : location, pageSize,
    });
  };

  useEffect(async () => {
    const pathname = get(history, 'location.pathname', '');
    let newLocations = [];
    let filter = null;

    // Логи для админов + менеджеров
    if (getRole().value === 'manager' || getRole().value === 'admin') {
      if (pathname === routes.logs) {
        setIsShowFilter(true);
        setSelectedFilter('finance');
        filter = 'finance';
      }
      if (pathname === routes.payment) {
        setSelectedFilter('finance');
        filter = 'finance';
      }
      if (pathname === routes.users) {
        setSelectedFilter('financeAndBooking');
        filter = 'financeAndBooking';
      }
      const managerLocations = await getLocations();
      newLocations = orderBy(managerLocations.data.filter((l) => l.status === 'active'), 'orderIndex');
    }

    // логи для клиентов
    if (getRole().value === 'client' || getRole().value === 'trainer') {
      const clientLocations = await getUserBalance();
      newLocations = orderBy(clientLocations.data.filter((l) => l.location.status === 'active').map((l) => ({ ...l.location, ...l })), 'orderIndex');
    }

    setLocations(newLocations);
    const location = newLocations[0]?.id;
    if (location) {
      const monthYear = dayjs().format('YYYY-MM');
      getData(monthYear, location, filter, 0)
        .then((res) => {
          setPaginationTotal(Math.ceil(res.tableSize / pageSize));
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
    getData(monthYear, selectedLocationId, selectedFilter, 0)
      .then((res) => {
        setPaginationCurrent(1);
        setPaginationTotal(Math.ceil(res.tableSize / pageSize));
        setActivity(res.data || []);
        setSelectedDate(newDate);
        setIsLoading(false);
      });
  };

  const onChangeLocation = (newLocationId) => {
    setIsLoading(true);
    const monthYear = selectedDate.format('YYYY-MM');
    getData(monthYear, newLocationId, selectedFilter, 0)
      .then((res) => {
        setPaginationCurrent(1);
        setPaginationTotal(Math.ceil(res.tableSize / pageSize));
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
    getData(
      monthYear, selectedLocationId, selectedFilter, newPage - 1,
    )
      .then((res) => {
        setPaginationCurrent(newPage);
        setPaginationTotal(Math.ceil(res.tableSize / pageSize));
        setActivity(res.data || []);
        setIsLoading(false);
      });
  };

  const onChangeFilter = (newFilter) => {
    setSelectedFilter(newFilter);
    const monthYear = selectedDate.format('YYYY-MM');
    getData(monthYear, selectedLocationId, newFilter, 0)
      .then((res) => {
        setPaginationCurrent(1);
        setPaginationTotal(Math.ceil(res.tableSize / pageSize));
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
        onChangeFilter={onChangeFilter}
        selectedFilter={selectedFilter}
        isUserLogs={!!user}
      />
      {isLoading && <Loader />}
    </>
  );
}


Logs.propTypes = {
  history: PropTypes.shape().isRequired,
  user: PropTypes.shape(),
};

Logs.defaultProps = {
  user: null,
};

export default withRouter(Logs);
