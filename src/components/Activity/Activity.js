import React from 'react';
import PropTypes from 'prop-types';
import getRole from '../../utils/getRole';


function Activity({
  activity,
}) {
  if (activity.type === 'Вход на сайт' || activity.type === 'Выход из аккаунта' || activity.type === 'Регистрация на сайте' || activity.type === 'Активация учетной записи' || activity.type === 'Установка пароля') {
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
        {getRole().value === 'admin' && (
        <div className="history-list__location" style={{ marginLeft: '100px' }}>
          <span className="history-list__title">Пользователь</span>
          <div className="history-list__location-1">{activity.author?.id ? `${activity.author.lastName} ${activity.author.firstName}` : ''}</div>
        </div>
        )}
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
        {getRole().value === 'admin' && (
        <div className="history-list__location" style={{ marginLeft: '100px' }}>
          <span className="history-list__title">Пользователь</span>
          <div className="history-list__location-1">{activity.author?.id ? `${activity.author.lastName} ${activity.author.firstName}` : ''}</div>
        </div>
        )}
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
        {getRole().value === 'admin' && (
        <div className="history-list__location" style={{ marginLeft: '100px' }}>
          <span className="history-list__title">Пользователь</span>
          <div className="history-list__location-1">{activity.author?.id ? `${activity.author.lastName} ${activity.author.firstName}` : ''}</div>
        </div>
        )}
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
          <span className="history-list__title">Дата и время брони</span>
          <div className="history-list__time-1">{activity.bookingDateString}</div>
          <div className="history-list__time-2">{activity.bookingTime}</div>
        </div>
        {getRole().value === 'admin' && (
        <div className="history-list__location" style={{ marginLeft: '100px' }}>
          <span className="history-list__title">Пользователь</span>
          <div className="history-list__location-1">{activity.author?.id ? `${activity.author.lastName} ${activity.author.firstName}` : ''}</div>
        </div>
        )}
      </div>
    );
  }
  if (activity.type === 'Изменение баланса') {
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
          <span className="history-list__title">Сумма</span>
          <div className="history-list__info-1">{`${activity.sum < 0 ? 'Расход' : 'Пополнение'} ${activity.sum}`}</div>
          {activity.balanceAfter && activity.balanceBefore && (
          <div className="history-list__info-2">
            <span>Баланс:</span>
            <span style={{ textDecoration: 'line-through', margin: '0px 5px' }}>{activity.balanceBefore}</span>
            <span>{activity.balanceAfter}</span>
          </div>
          )}
        </div>
        {getRole().value !== 'client' && !getRole().value !== 'trainer' && (
        <div className="history-list__time">
          <span className="history-list__title">Кто поменял</span>
          <div className="history-list__location-1">{activity.author?.id ? `${activity.author.lastName} ${activity.author.firstName}` : ''}</div>
        </div>
        )}
        {getRole().value !== 'client' && getRole().value !== 'trainer' && (
        <div className="history-list__location" style={{ marginLeft: '100px', width: '15%' }}>
          <span className="history-list__title">Кому поменял</span>
          <div className="history-list__location-1">{activity.user?.id ? `${activity.user.lastName} ${activity.user.firstName}` : ''}</div>
        </div>
        )}
        {getRole().value !== 'client' && !getRole().value !== 'trainer' && activity.booking?.roomName && (
        <div className="history-list__location" style={{ marginLeft: '50px', width: '15%' }}>
          <span className="history-list__title">Бронирование</span>
          <div className="history-list__info-1">
            {activity.booking?.roomName}
          </div>
          <div className="history-list__info-2">
            {`${activity.booking?.dateString} ${activity.booking?.time}`}
          </div>
        </div>
        )}
      </div>
    );
  }
  return null;
}

Activity.propTypes = {
  activity: PropTypes.shape().isRequired,
};

export default Activity;
