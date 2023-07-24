/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';


function LogsPageClient({
  onChangeLocation, locations, selectedLocationId, selectedDate, onChageMonth, activities,
}) {
  return (
    <div className="content">
      <div className="content-wrapper">
        <div className="profile-wrapper">
          <div className="history-menu__wrapper">
            <h2 className="h2_common">Выберите адрес</h2>
            <div className="subcontent-menu">
              {locations.map((location) => (
                <div
                  className={`subcontent-menu__adress ${selectedLocationId === location.id ? 'active' : ''}`}
                  key={location.id}
                  onClick={() => onChangeLocation(location.id)}
                >
                  <div className="subcontent-menu__img">
                    <img src={location.location?.logo?.urlLink} alt="Вознесенский" />
                  </div>
                  <div className="subcontent-menu__title">
                    <h3>{location.location?.address}</h3>
                    <div className="work-time">{`с ${location.location?.timeFrom} до ${location.location?.timeTo}`}</div>
                    <div className={`balance-user ${location.sum > 0 ? 'balance_up' : 'balance_down'}`}>{`${location.sum}₽`}</div>
                  </div>
                  <button className="subcontent-menu__action" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <h2 className="h2_common">История операций</h2>
        <div className="switch-calendar switch-calendar__light">
          <div className="switch-calendar__light__month">{`${selectedDate.format('MMMM')}, ${selectedDate.format('YYYY')}`}</div>
          <div className="switch-calendar__light__arrow" />
        </div>
        <div className="history-list__wrapper">
          <div className="history-list">
            {/* <div className="history-list__item history-list__paid">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Пополнение баланса
                </div>
                <div className="history-list__info-2">
                  30.07.2023. 10:00:00
                </div>
              </div>
              <div className="history-list__location">
                <span className="history-list__title">Локация</span>
                <div className="history-list__location-1">Пестовский</div>
              </div>
              <div className="history-list__target">
                <span className="history-list__title">Кто пополнил</span>
                <div className="history-list__target-name">Администратор Номер Два</div>
              </div>
              <div className="history-list__account">
                <span className="history-list__title">Приход</span>
                <div className="history-list__account-1 history-list__account_up">
                  2000
                  <span>₽</span>
                </div>
              </div>
              <div className="history-list__payment">
                <span className="history-list__title">Баланс</span>
                <div className="history-list__overall">
                  4150
                  <span>₽</span>
                </div>
              </div>
            </div>
            <div className="history-list__item history-list__pay">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Бронирование кабинета
                </div>
                <div className="history-list__info-2">
                  23.06.2023. 12:14:20
                </div>
              </div>
              <div className="history-list__location">
                <span className="history-list__title">Кабинет\зал</span>
                <div className="history-list__location-1">Вознесенский</div>
                <div className="history-list__location-2">Кабинет 2</div>
              </div>
              <div className="history-list__time">
                <span className="history-list__title">Дата и время</span>
                <div className="history-list__time-1">25.06.2023</div>
                <div className="history-list__time-2">11:00-12:00</div>
              </div>
              <div className="history-list__account">
                <span className="history-list__title">Оплата</span>
                <div className="history-list__account-1 history-list__account_down">
                  400
                  <span>₽</span>
                </div>
              </div>
              <div className="history-list__payment">
                <span className="history-list__title">Баланс</span>
                <div className="history-list__overall">
                  2150
                  <span>₽</span>
                </div>
              </div>
            </div>
            <div className="history-list__item history-list__pay">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Бронирование кабинета
                </div>
                <div className="history-list__info-2">
                  23.06.2023. 12:04:54
                </div>
              </div>
              <div className="history-list__location">
                <span className="history-list__title">Кабинет\зал</span>
                <div className="history-list__location-1">Вознесенский</div>
                <div className="history-list__location-2">Кабинет 5</div>
              </div>
              <div className="history-list__time">
                <span className="history-list__title">Дата и время</span>
                <div className="history-list__time-1">26.06.2023</div>
                <div className="history-list__time-2">12:00-13:00</div>
              </div>
              <div className="history-list__account">
                <span className="history-list__title">Оплата</span>
                <div className="history-list__account-1 history-list__account_down">
                  400
                  <span>₽</span>
                </div>
              </div>
              <div className="history-list__payment">
                <span className="history-list__title">Баланс</span>
                <div className="history-list__overall">
                  2550
                  <span>₽</span>
                </div>
              </div>
            </div>
            <div className="history-list__item history-list__paid">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Отмена бронирования (полный возврат)
                </div>
                <div className="history-list__info-2">
                  22.06.2023. 14:11:10
                </div>
              </div>
              <div className="history-list__location">
                <span className="history-list__title">Кабинет\зал</span>
                <div className="history-list__location-1">Вознесенский</div>
                <div className="history-list__location-2">Кабинет 2</div>
              </div>
              <div className="history-list__time">
                <span className="history-list__title">Дата и время</span>
                <div className="history-list__time-1">24.06.2023</div>
                <div className="history-list__time-2">11:00-12:00</div>
              </div>
              <div className="history-list__account">
                <span className="history-list__title">Оплата</span>
                <div className="history-list__account-1 history-list__account_up">
                  400
                  <span>₽</span>
                </div>
              </div>
              <div className="history-list__payment">
                <span className="history-list__title">Баланс</span>
                <div className="history-list__overall">
                  2950
                  <span>₽</span>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}


LogsPageClient.propTypes = {
  onChangeLocation: PropTypes.func.isRequired,
  locations: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  selectedLocationId: PropTypes.string,
  selectedDate: PropTypes.shape().isRequired,
  onChageMonth: PropTypes.func.isRequired,
  activities: PropTypes.arrayOf(PropTypes.shape()).isRequired,
};

LogsPageClient.defaultProps = {
  selectedLocationId: null,
};


export default LogsPageClient;
