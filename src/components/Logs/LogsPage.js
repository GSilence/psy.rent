/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';
import Activity from '../Activity/Activity';
import userDefaultLogo from '../../assets/images/defaultuserlogo.jpg';


function LogsPage({
  onChangeLocation, locations, selectedLocationId, selectedDate, onChageMonth, activities, isShowFilter, onPaginationClick,
  paginationTotal, paginationCurrent, onChangeFilter, selectedFilter, isUserLogs,
}) {
  const filters = [{ id: 'system', value: 'Системное' }, { id: 'finance', value: 'Финансы' }, { id: 'booking', value: 'Бронирования' }, { id: 'administration', value: 'Управление' }];

  return (
    <div className="content" style={isUserLogs ? { width: '100%' } : {}}>
      <div className="content-wrapper">
        <div className="profile-wrapper">
          <div className="statistics-menu">
            <h2 className="h2_common">Выберите адрес</h2>
            <div className="subcontent-menu">
              {locations.map((l) => (
                <div
                  className={`subcontent-menu__adress ${selectedLocationId === l.id ? 'active' : ''}`}
                  key={l.id}
                  onClick={() => onChangeLocation(l.id)}
                >
                  <div className="subcontent-menu__img">
                    <img src={l?.logo?.urlLink || userDefaultLogo} alt="Вознесенский" />
                  </div>
                  <div className="subcontent-menu__title">
                    <h3>{l.address}</h3>
                    <div className="work-time">{`с ${l.timeFrom}:00 до ${l.timeTo}:00`}</div>
                    <div className="subcontent-menu__balance">{l.sum && <div className={`balance-user ${l.sum > 0 ? 'balance_up' : 'balance_down'}`}>{`${l.sum}₽`}</div>}</div>
                  </div>
                  <button className="subcontent-menu__action" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <h2 className="h2_common">История операций</h2>
        {isShowFilter && (
        <div className="tabs-content">
          {filters.map((f) => <a className={`tabs-content__item ${f.id === selectedFilter ? 'active' : ''}`} key={f.id} onClick={() => onChangeFilter(f.id)}>{f.value}</a>)}
        </div>
        )}
        <div className="switch-calendar switch-calendar__light">
          <div className="switch-calendar__light__month">{`${selectedDate.format('MMMM')}, ${selectedDate.format('YYYY')}`}</div>
          <div className="switch-calendar__light__button">
            <div className="switch-calendar__light__button__left" onClick={() => onChageMonth(selectedDate.add(-1, 'M'))} />
            <div className="switch-calendar__light__button__calendar" />
            <div className="switch-calendar__light__button__right" onClick={() => onChageMonth(selectedDate.add(1, 'M'))} />
          </div>
        </div>
        {activities.length > 0 && (
        <div className="history-list__wrapper">
          <div className="history-list__title-str" />
          <div className="history-list">
            {activities.map((a) => (
              <Activity activity={a} key={a.id} />
            ))}
            <div className="pagination">
              {paginationCurrent === 1 && <span className="pagination__item pagination__item-prev disable" />}
              {paginationCurrent !== 1 && <a className="pagination__item pagination__item-prev" onClick={() => onPaginationClick('left')} />}

              {Array(paginationTotal).fill(0).map((_, index) => {
                if (paginationCurrent === index + 1) {
                  return <span className="pagination__item active" key={index}>{index + 1}</span>;
                }
                return <a className="pagination__item" onClick={() => onPaginationClick(index + 1)} key={index}>{index + 1}</a>;
              })}

              {paginationCurrent === paginationTotal && <span className="pagination__item pagination__item-next disable" />}
              {paginationCurrent !== paginationTotal && <a className="pagination__item pagination__item-next" onClick={() => onPaginationClick('right')} />}
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}


LogsPage.propTypes = {
  onChangeLocation: PropTypes.func.isRequired,
  locations: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  selectedLocationId: PropTypes.string,
  selectedDate: PropTypes.shape().isRequired,
  onChageMonth: PropTypes.func.isRequired,
  activities: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  isShowFilter: PropTypes.bool.isRequired,
  onPaginationClick: PropTypes.func.isRequired,
  paginationTotal: PropTypes.number.isRequired,
  paginationCurrent: PropTypes.number.isRequired,
  onChangeFilter: PropTypes.func.isRequired,
  selectedFilter: PropTypes.string,
  isUserLogs: PropTypes.bool.isRequired,
};

LogsPage.defaultProps = {
  selectedLocationId: null,
  selectedFilter: null,
};


export default LogsPage;
