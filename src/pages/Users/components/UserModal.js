/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';
import roles from '../../../utils/roleOptions';


function UserModal({
  user, onSaveUser, onCancelUser, onChangeStatusUser, selectedRole,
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
            {!user.isNew && <button className="link link_border" onClick={() => onChangeStatusUser({ isBlocked: !user.isBlocked, id: user.id })}>{user.isBlocked ? 'Разбанить' : 'Забанить'}</button>}
            {!user.isNew && <button className="link link_border" onClick={() => onChangeStatusUser({ isDeleted: true, id: user.id })}>Удалить аккаунт</button>}
            {!user.isNew && <button className="link link_border" onClick={() => onChangeStatusUser({ isActive: !user.isActive, id: user.id })}>{user.isActive ? 'Деактивировать' : 'Активировать'}</button>}
          </div>
          <form className="users-form">
            <h3>Личные данные</h3>
            <div className="typical-form__2row">
              <label className="typical-form__label typical-form__label_50">
                <span>Имя</span>
                <input className="typical-form__input input-editable" type="text" id="user-firstName" defaultValue={user.firstName} placeholder="Иван" />
              </label>
              <label className="typical-form__label typical-form__label_50">
                <span>Фамилия</span>
                <input className="typical-form__input input-editable" type="text" id="user-lastName" defaultValue={user.lastName} placeholder="Иванов" />
              </label>
            </div>
            <div className="typical-form__2row">
              <label htmlFor="email" className="typical-form__label typical-form__label_50">
                <span>Email</span>
                <input className="typical-form__input input-editable" type="text" id="user-email" defaultValue={user.email} placeholder="email@ya.ru" />
              </label>
              <label htmlFor="phone" className="typical-form__label typical-form__label_50">
                <span>Телефон</span>
                <input className="typical-form__input input-editable" type="text" id="user-phone" defaultValue={user.phone} placeholder="+79991112233" />
              </label>
            </div>
            <div className="typical-form__2row">
              <label htmlFor="phone" className="typical-form__label typical-form__label_50">
                <span>Пароль</span>
                <input className="typical-form__input input-editable" name="pass" type="text" placeholder="Пароль" id="user-password" defaultValue={user.passwordView} />
              </label>
            </div>
            <div className="typical-form__2row">
              <label htmlFor="role" className="typical-form__label typical-form__label_50">
                <span>Роль</span>
                <select className="typical-form__input input-editable" id="user-role" defaultValue={user.role || selectedRole}>
                  {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </label>
            </div>
            <h3>Локации</h3>
            <div className="typical-form__2row">
              {user.balances.map((balance) => (
                <label htmlFor="loc-1" className="typical-form__label typical-form__label_50" key={balance.id}>
                  <span>{balance.location?.name}</span>
                  <div style={{
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: '10px',
                  }}
                  >
                    <input style={{ width: '60%' }} className="typical-form__input typical-form__label_long typical-form__label_margin input-editable" type="number" id={`user-sum-${balance.id}`} defaultValue={balance.sum} />
                    <input style={{ width: '40%' }} className="typical-form__input typical-form__label_long typical-form__label_margin input-editable" type="number" id={`user-minSum-${balance.id}`} defaultValue={balance.minSum} />
                  </div>
                  <span>Скидка</span>
                  <div className="typical-form__discount">
                    <input className="typical-form__input typical-form__50 input-editable" type="number" min={0} id={`user-discount-${balance.id}`} defaultValue={balance.discountPercent || balance.discountFixed} />
                    <div className="typical-form__discount-50">
                      <div className="switch-button">
                        <input className="typical-form__input switch-button-checkbox" type="checkbox" id={`user-discountFixed-${balance.id}`} defaultChecked={!!balance.discountFixed} />
                        <div className="switch-button-label">
                          <div className="switch-button-label-span">%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </label>
              ))}
            </div>

            <h3>Комментарий по пользователю</h3>
            <label htmlFor="comment" className="typical-form__label typical-form__label_long">
              <textarea className="typical-form__textarea" id="user-comment" defaultValue={user.comment} />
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
  selectedRole: PropTypes.string.isRequired,
};

export default UserModal;
