/* eslint-disable react/no-unescaped-entities */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import PropTypes from 'prop-types';


function ProfilePageManager({
  user, onEdit, isEdit, activity,
}) {
  console.log(activity, 'activity');
  return (
    <div className="content">
      <div className="content-wrapper">
        <div className="client-header profile-header">
          <img className="profile-ava" src={user.logoURL} alt="Имя клиента" />
          {!isEdit && (
          <div className="profile-foto">
            <div className="profile-foto__fullname">{user.fullName}</div>
            <div className="profile-foto__email">{user.email}</div>
            <div className="profile-foto__role">Менеджер (уровень доступа)</div>
          </div>
          )}
          {isEdit && (
            <div className="profile-foto" style={{ display: 'flex', flexDirection: 'column' }}>
              <input className="profile-foto__fullname edit" defaultValue={user.fullName} id="profile-fullName" />
              <input className="profile-foto__email edit" defaultValue={user.email} id="profile-email" />
            </div>
          )}
          <div className="btn btn_border btn_edit btn_rounded btn_right" onClick={onEdit}>{isEdit ? 'Сохранить' : 'Редактировать'}</div>
        </div>
        <h2 className="h2_common">Последние операции сотрудника</h2>
        <div className="history-list__wrapper">
          {/* <div className="history-list">
            <div className="history-list__item history-list__sys">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Вход на сайт
                </div>
                <div className="history-list__info-2">
                  23.06.2023. 12:04:20
                </div>
              </div>
            </div>
            <div className="history-list__item history-list__sys">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Редактирование помещения
                </div>
                <div className="history-list__info-2">
                  23.06.2023. 12:04:20
                </div>
              </div>
              <div className="history-list__location">
                <span className="history-list__title">Кабинет\зал</span>
                <div className="history-list__location-1">Вознесенский</div>
                <div className="history-list__location-2">Кабинет 2</div>
              </div>
            </div>
            <div className="history-list__item history-list__sys">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Добавление помещения
                </div>
                <div className="history-list__info-2">
                  23.06.2023. 13:04:20
                </div>
              </div>
              <div className="history-list__location">
                <span className="history-list__title">Кабинет\зал</span>
                <div className="history-list__location-1">Вознесенский</div>
                <div className="history-list__location-2">Кабинет 4</div>
              </div>
            </div>
            <div className="history-list__item history-list__process">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Запись психолога на слот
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
                <div className="history-list__time-2">11:00-12:00, 12:00-13:00, 15:00-16:00</div>
              </div>
            </div>
            <div className="history-list__item history-list__process">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Удаление брони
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
            </div>
            <div className="history-list__item history-list__process">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Перенос брони
                </div>
                <div className="history-list__info-2">
                  23.06.2023. 12:14:20
                </div>
              </div>
              <div className="history-list__location">
                <span className="history-list__title">Кабинет\зал</span>
                <div className="history-list__location-1">Вознесенский</div>
                <div className="history-list__location-2">Кабинет 2 -> Кабинет 2</div>
              </div>
              <div className="history-list__time">
                <span className="history-list__title">Дата и время</span>
                <div className="history-list__time-1">25.06.2023 -> 25.06.2023</div>
                <div className="history-list__time-2">11:00-12:00 -> 15:00-16:00</div>
              </div>
            </div>
            <div className="history-list__item history-list__money">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Пополнение баланса
                </div>
                <div className="history-list__info-2">
                  23.06.2023. 18:04:20
                </div>
              </div>
              <div className="history-list__target">
                <span className="history-list__title">Пользователь</span>
                <div className="history-list__target-name">Филатова Елена</div>
              </div>
              <div className="history-list__account">
                <span className="history-list__title">Приход</span>
                <div className="history-list__account-1 history-list__account_up">
                  6000
                  <span>₽</span>
                </div>
              </div>
            </div>
            <div className="history-list__item history-list__money">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Снятие денег с баланса
                </div>
                <div className="history-list__info-2">
                  23.06.2023. 18:04:20
                </div>
              </div>
              <div className="history-list__target">
                <span className="history-list__title">Пользователь</span>
                <div className="history-list__target-name">Сергеев Константин</div>
                <div className="history-list__target_descr">
                  Здесь можно указать причину снятия
                </div>
              </div>
              <div className="history-list__account">
                <span className="history-list__title">Расход</span>
                <div className="history-list__account-1 history-list__account_down">
                  1000
                  <span>₽</span>
                </div>
              </div>
            </div>
            <div className="history-list__item history-list__process">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Заключение договора
                  <br />
                  {' '}
                  (функционал под вопросом)
                </div>
                <div className="history-list__info-2">
                  23.06.2023. 12:14:20
                </div>
              </div>
              <div className="history-list__target">
                <span className="history-list__title">Пользователь</span>
                <div className="history-list__target-name">Сергеев Константин</div>
                <div className="history-list__target_descr">
                  Здесь может быть комментарий насчет заключенного договора
                </div>
              </div>
              <div className="history-list__location">
                <span className="history-list__title">Локация</span>
                <div className="history-list__location-1">Вознесенский</div>
                <div className="history-list__location-2">Кабинет 2, Кабинет 3, Кабинет 4</div>
              </div>
              <div className="history-list__time">
                <span className="history-list__title">Условия договора</span>
                <div className="history-list__time-1">с 25.06.2023 до 15.08.2023</div>
                <div className="history-list__time-2">11:00-12:00, 15:00-16:00</div>
              </div>
            </div>
            <div className="history-list__item history-list__process">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">Добавление нового пользователя</div>
                <div className="history-list__info-2">23.06.2023. 12:14:20</div>
              </div>
              <div className="history-list__target">
                <span className="history-list__title">Пользователь</span>
                <div className="history-list__target-name">Климова Елена</div>
              </div>
              <div className="history-list__param">
                <span className="history-list__title">Данные для связи</span>
                <div className="history-list__param-1">+7 999 034-43-53</div>
                <div className="history-list__param-2">eleklimo@gmail.com</div>
              </div>
            </div>
            <div className="history-list__item history-list__sys">
              <div className="history-list__info">
                <span className="history-list__title">Событие</span>
                <div className="history-list__info-1">
                  Выход из аккаунта
                </div>
                <div className="history-list__info-2">
                  23.06.2023. 18:04:20
                </div>
              </div>
            </div>
            <div className="pagination">
              <span className="pagination__item pagination__item-prev disable" />
              <span className="pagination__item active">1</span>
              <a href="#" className="pagination__item">2</a>
              <a href="#" className="pagination__item">3</a>
              <a href="#" className="pagination__item">4</a>
              <a href="#" className="pagination__item">5</a>
              <a href="#" className="pagination__item pagination__item-next" />
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}


ProfilePageManager.propTypes = {
  user: PropTypes.shape().isRequired,
  onEdit: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  activity: PropTypes.arrayOf(PropTypes.shape()).isRequired,
};


export default ProfilePageManager;
