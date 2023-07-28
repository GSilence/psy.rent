import React from 'react';
import PropTypes from 'prop-types';


function Activity({
  activity,
}) {
  if (activity.type === 'Вход на сайт' || activity.type === 'Выход из аккаунта' || activity.type === 'Регистрация на сайте') {
    return (
      <div className="history-list__item history-list__sys">
        <div className="history-list__info">
          <span className="history-list__title">Событие</span>
          <div className="history-list__info-1">
            {activity.type}
          </div>
          <div className="history-list__info-2">
            {`${activity.dateString} ${activity.time}`}
          </div>
        </div>
      </div>
    );
  }
  if (activity.type === 'Редактирование помещения' || activity.type === 'Добавление помещения') {
    return (
      <div className="history-list__item history-list__sys">
        <div className="history-list__info">
          <span className="history-list__title">Событие</span>
          <div className="history-list__info-1">
            {activity.type}
          </div>
          <div className="history-list__info-2">
            {`${activity.dateString} ${activity.time}`}
          </div>
        </div>
        <div className="history-list__location">
          <span className="history-list__title">Кабинет\зал</span>
          <div className="history-list__location-1">{activity.locationName}</div>
          <div className="history-list__location-2">{activity.roomName}</div>
        </div>
      </div>
    );
  }
  if (activity.type === 'Редактирование здания') {
    return (
      <div className="history-list__item history-list__sys">
        <div className="history-list__info">
          <span className="history-list__title">Событие</span>
          <div className="history-list__info-1">
            {activity.type}
          </div>
          <div className="history-list__info-2">
            {`${activity.dateString} ${activity.time}`}
          </div>
        </div>
        <div className="history-list__location">
          <span className="history-list__title">Локация</span>
          <div className="history-list__location-1">{activity.locationName}</div>
        </div>
      </div>
    );
  }
  if (activity.type === 'Создание брони' || activity.type === 'Удаление брони') {
    return (
      <div className="history-list__item history-list__process">
        <div className="history-list__info">
          <span className="history-list__title">Событие</span>
          <div className="history-list__info-1">
            {activity.type}
          </div>
          <div className="history-list__info-2">
            {`${activity.dateString} ${activity.time}`}
          </div>
        </div>
        <div className="history-list__location">
          <span className="history-list__title">Кабинет\зал</span>
          <div className="history-list__location-1">{activity.locationName}</div>
          <div className="history-list__location-2">{activity.roomName}</div>
        </div>
        <div className="history-list__time">
          <span className="history-list__title">Дата и время</span>
          <div className="history-list__time-1">{activity.bookingDateString}</div>
          <div className="history-list__time-2">{activity.bookingTime}</div>
        </div>
      </div>
    );
  }
  return null;
}

Activity.propTypes = {
  activity: PropTypes.shape().isRequired,
};

export default Activity;
