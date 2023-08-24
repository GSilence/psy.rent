/* eslint-disable react/no-unescaped-entities */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import Activity from '../../components/Activity/Activity';
import userDefaultLogo from '../../assets/images/defaultuserlogo.jpg';
import getRole from '../../utils/getRole';


function ProfilePageManager({
  user, onEdit, isEdit, activities,
}) {
  useEffect(() => {
    const fileInput = document.getElementById('profile-logo');
    if (fileInput) {
      fileInput.addEventListener('change', (event) => {
        const { files } = event.target;
        const file = files[0];
        const reader = new FileReader();
        const imgtag = document.getElementById('profile-img');

        reader.onload = (e) => {
          imgtag.src = e.target.result;
        };

        if (file) {
          reader.readAsDataURL(file);
        }
      });
    }
  }, []);

  return (
    <div className="content">
      <div className="content-wrapper">
        <div className="client-header profile-header">
          <div style={{
            width: '120px', height: '120px', position: 'relative',
          }}
          >
            <img id="profile-img" className="profile-ava" src={user?.logo?.urlLink ? user.logo.urlLink : userDefaultLogo} alt="Имя клиента" />
            <input
              type="file"
              id="profile-logo"
              style={{
                position: 'absolute', top: 0, left: 0, zIndex: 2, width: '120px', height: '120px', opacity: 0, cursor: 'pointer', display: isEdit ? 'block' : 'none',
              }}
            />
          </div>
          {!isEdit && (
          <div className="profile-foto">
            <div className="profile-foto__fullname">{user.fullName}</div>
            <div className="profile-foto__email">{user.email}</div>
            <div className="profile-foto__role">{`${getRole()?.name} (уровень доступа)`}</div>
          </div>
          )}
          {isEdit && (
            <div className="profile-foto">
              <input className="profile-foto__fullname edit" defaultValue={user.fullName} id="profile-fullName" />
              <input className="profile-foto__email edit" defaultValue={user.email} id="profile-email" />
            </div>
          )}
          <div className="btn btn_border btn_edit btn_rounded btn_right" onClick={onEdit}>{isEdit ? 'Сохранить' : 'Редактировать'}</div>
        </div>
        <h2 className="h2_common">Последние операции сотрудника</h2>
        <div className="history-list__wrapper">
          <div className="history-list">
            {activities.map((a) => (
              <Activity activity={a} key={a.id} />
            ))}
            {/*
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
             */}
            {/* <div className="pagination">
              <span className="pagination__item pagination__item-prev disable" />
              <span className="pagination__item active">1</span>
              <a href="#" className="pagination__item">2</a>
              <a href="#" className="pagination__item">3</a>
              <a href="#" className="pagination__item">4</a>
              <a href="#" className="pagination__item">5</a>
              <a href="#" className="pagination__item pagination__item-next" />
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}


ProfilePageManager.propTypes = {
  user: PropTypes.shape().isRequired,
  onEdit: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  activities: PropTypes.arrayOf(PropTypes.shape()).isRequired,
};


export default ProfilePageManager;
