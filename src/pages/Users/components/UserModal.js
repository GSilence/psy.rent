/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';


function UserModal({
  user, onSaveUser, onCancelUser, onChangeStatusUser,
}) {
  return (
    <>
      <div className="shadow active" />
      <div className="modal-edit-user modal-common show-block">
        <div className="modal-mobile">
          <div className="modal-common__header">
            <h2>Редактирование пользователя</h2>
            <button className="action-close btn__close" onClick={onCancelUser} />
          </div>
          <div className="modal-btns modal-btns_top">
            <button className="link link_border" onClick={() => onChangeStatusUser({ isBlocked: true })}>Забанить</button>
            <button className="link link_border" onClick={() => onChangeStatusUser({ isDeleted: true })}>Удалить аккаунт</button>
            <button className="link link_border" onClick={() => onChangeStatusUser({ isActive: true })}>Активировать</button>
          </div>
          <form className="typical-form">
            <h3>Личные данные</h3>
            <label htmlFor="fio" className="typical-form__label typical-form__label_long">
              <span>Фамилия Имя</span>
              <input className="typical-form__input input-editable" name="fio" type="text" placeholder="Например, Петров Сергей" value="Селезнева Алла" />
            </label>
            <div className="typical-form__2row">
              <label htmlFor="email" className="typical-form__label typical-form__label_50">
                <span>Email</span>
                <input className="typical-form__input input-editable" name="email" type="text" placeholder="mail@yandex.ru" value="seleznev@yandex.ru" />
              </label>
              <label htmlFor="phone" className="typical-form__label typical-form__label_50">
                <span>Телефон</span>
                <input className="typical-form__input input-editable" name="phone" type="text" placeholder="+7 --- ---------" value="+7 999 434-23-43" />
              </label>
            </div>
            <h3>Локации</h3>
            <div className="typical-form__2row">
              <label htmlFor="loc-1" className="typical-form__label typical-form__label_50">
                <span>Вознесенский</span>
                <input className="typical-form__input typical-form__label_long typical-form__label_margin input-editable" name="loc-1" type="text" placeholder="-1410₽" />
                <span>Скидка</span>
                <div className="typical-form__discount">
                  <input className="typical-form__input typical-form__50 input-editable" name="loc-1-dis" type="text" placeholder="50" />
                  <div className="typical-form__discount-50">
                    <div className="switch-button">
                      <input className="typical-form__input switch-button-checkbox" type="checkbox" />
                      <div className="switch-button-label">
                        <div className="switch-button-label-span">%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </label>
              <label htmlFor="loc-2" className="typical-form__label typical-form__label_50">
                <span>Пестовский</span>
                <input className="typical-form__input typical-form__label_long typical-form__label_margin input-editable" name="loc-4" type="text" placeholder="0₽" />
                <span>Скидка</span>
                <div className="typical-form__discount">
                  <input className="typical-form__input typical-form__50 input-editable" name="loc-2-dis" type="text" placeholder="100" />
                  <div className="typical-form__discount-50">
                    <div className="switch-button">
                      <input className="typical-form__input switch-button-checkbox" type="checkbox" />
                      <div className="switch-button-label">
                        <div className="switch-button-label-span">%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </label>
            </div>
            <div className="typical-form__2row">
              <label htmlFor="loc-3" className="typical-form__label typical-form__label_50">
                <span>МИГиП</span>
                <input className="typical-form__input typical-form__label_long typical-form__label_margin input-editable" name="loc-3" type="text" placeholder="3120₽" />
                <span>Скидка</span>
                <div className="typical-form__discount">
                  <input className="typical-form__input typical-form__50 input-editable" name="loc-3-dis" type="text" placeholder="150" />
                  <div className="typical-form__discount-50">
                    <div className="switch-button">
                      <input className="typical-form__input switch-button-checkbox" type="checkbox" />
                      <div className="switch-button-label">
                        <div className="switch-button-label-span">%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </label>
              <label htmlFor="loc-4" className="typical-form__label typical-form__label_50">
                <span>Джинерик</span>
                <input className="typical-form__input typical-form__label_long typical-form__label_margin input-editable" name="loc-4" type="text" placeholder="0₽" />
                <span>Скидка</span>
                <div className="typical-form__discount">
                  <input className="typical-form__input typical-form__50 input-editable" name="loc-4-dis" type="text" placeholder="0" />
                  <div className="typical-form__discount-50">
                    <div className="switch-button">
                      <input className="typical-form__input switch-button-checkbox" type="checkbox" />
                      <div className="switch-button-label">
                        <div className="switch-button-label-span">%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </label>
            </div>
            <h3>Комментарий по пользователю</h3>
            <label htmlFor="comment" className="typical-form__label typical-form__label_long">
              <textarea className="typical-form__textarea" name="comment" placeholder="-" />
            </label>
          </form>
          <div className="modal-btns">
            <button className="action-close btn btn_yes btn_rounded" onClick={onSaveUser}>Сохранить</button>
            <button className="action-close btn btn_no btn_rounded" onClick={onCancelUser}>Отменить</button>
          </div>
        </div>
      </div>
    </>
  );
}

UserModal.propTypes = {
  user: PropTypes.shape().isRequired,
  onSaveUser: PropTypes.func.isRequired,
  onCancelUser: PropTypes.func.isRequired,
  onChangeStatusUser: PropTypes.func.isRequired,
};

export default UserModal;
