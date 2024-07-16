/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/button-has-type */
/* eslint-disable max-len */
import React from 'react';
import PropTypes from 'prop-types';


function LoginPage({
  isLoading, onRegister, onLogin, isShowRegister, onRecoverPassword, isShowPasswordLogin, onShowPasswordLogin, isShowPasswordReg, onShowPasswordReg,
}) {
  return (
    <div className="main-page">
      <div className="main-page__wrapper">
        {isShowRegister && (
          <div className="main-page__left">
            <div className="main-page__left-header">
              <h2>Добро пожаловать на psy.rent</h2>
              <p>
                Заполните форму регистрации и вы сможете бронировать кабинеты в наших локациях.
                {' '}
                <a href="#list-location">Читать правила бронирования.</a>
              </p>
            </div>
            <form action="" className="typical-form form-registration typical-form__white-input">
              <label htmlFor="fio" className="typical-form__label typical-form__label_50">
                <input className="typical-form__input" name="name" type="text" placeholder="Фамилия" id="register-lastName" disabled={isLoading} />
              </label>
              <label htmlFor="fio" className="typical-form__label typical-form__label_50">
                <input className="typical-form__input" name="name" type="text" placeholder="Имя" id="register-firstName" disabled={isLoading} />
              </label>
              <label htmlFor="fio" className="typical-form__label typical-form__label_long">
                <input className="typical-form__input" name="email" type="text" placeholder="E-mail" id="register-email" disabled={isLoading} />
              </label>
              <label htmlFor="sum" className="typical-form__label typical-form__label_long">
                <input className="typical-form__input" name="pass" type="text" placeholder="Телефон" id="register-phone" disabled={isLoading} />
              </label>
              <label htmlFor="sum" className="typical-form__label typical-form__label_long" style={{ position: 'relative' }}>
                <input className="typical-form__input" name="pass" type={isShowPasswordReg ? 'text' : 'password'} placeholder="Пароль" id="register-password" disabled={isLoading} />
                <a
                  onClick={onShowPasswordReg}
                  style={{
                    position: 'absolute', top: '40%', right: '3%', fontSize: '11px', color: '#0074cc',
                  }}
                >
                  {isShowPasswordReg ? 'скрыть' : 'показать'}
                </a>
              </label>
              <p className="typical-form__lic-text">
                Нажимая на кнопку «Зарегистрироваться», вы соглашаетесь с
                {' '}
                <a href="#">правилами сайта</a>
                {' '}
                и
                {' '}
                <a href="#">политикой конфиденциальности</a>
                .
              </p>
              <a className="action-close btn btn_yes btn_full" onClick={onRegister}>Зарегистрироваться</a>
            </form>
          </div>
        )}
        <div className="main-page__right">
          <form action="" className="typical-form form-auth">
            <div className="modal-common__header h2_nomaring">
              <h2>Авторизация</h2>
            </div>
            <label htmlFor="fio" className="typical-form__label typical-form__label_long">
              <input className="typical-form__input" name="email" type="text" placeholder="Введите свою почту" id="login-email" disabled={isLoading} />
            </label>
            <label htmlFor="sum" className="typical-form__label typical-form__label_long" style={{ position: 'relative' }}>
              <input className="typical-form__input" name="pass" type={isShowPasswordLogin ? 'text' : 'password'} placeholder="Пароль" id="login-password" disabled={isLoading} />
              <a
                onClick={onShowPasswordLogin}
                style={{
                  position: 'absolute', top: '40%', right: '3%', fontSize: '11px', color: '#0074cc',
                }}
              >
                {isShowPasswordLogin ? 'скрыть' : 'показать'}
              </a>
            </label>
            <a className="action-close btn btn_yes btn_full" onClick={onLogin}>Войти</a>
            <a
              onClick={onRecoverPassword}
              className="forget-password"
            >
              Восстановить пароль
            </a>
          </form>
        </div>
      </div>
      <div className="white-zone">
        <div id="list-location" className="about-us">
          <h1>Условия бронирования кабинетов</h1>
          <ul>
            <li>Вы можете бронировать кабинеты на 2-4 недели вперед с текущей даты.</li>
            <li>Календарь бронирования и баланс доступен в профиле пользователя.</li>
            <li>При задолженности более 3000 руб возможность бронирования блокируется.</li>
            <li>Задолженность необходимо погасить не позднее 21 календарного дня с даты последней аренды.</li>
            <li>Пополнения баланса осуществляется через администратора.</li>
            <li>Вы можете отменить постоянную бронь в своем профиле.</li>
            <li>У вас может быть только один аккаунт.</li>
            <li>Если вы бронируете зал через раздел «Кабинеты», то можете его использовать только для индивидуальной работы. Для работы с группой вам необходимо забронировать зал как «Залы».</li>
          </ul>
          <h2>Условия бронирования залов:</h2>
          <p>Зал в качестве кабинета можно забронировать только для 3-ёх человек, одновременно находящихся в помещении. Если зал забронирован как кабинет, но приходит больше 3-ёх человек, администратор автоматически меняет бронь с кабинета на зал, в следствие чего меняется цена. Для бронирования зала на 4-ёх и более человек, просим связываться с администраторами локации</p>
          <h2>Правила отмены бронирования:</h2>
          <p>Отмена доступна онлайн в профиле пользователя. При отмене более, чем за 48 часов до наступления часа бронирования, возврат составит 100% от стоимости брони. При отмене в промежуток от 48 до 24 часов до наступления часа бронирования, возврат - 50% стоимости брони. При отмене менее, чем за 24 часа до наступления часа бронирования, возврат составит 10% от стоимости.</p>
          <p>Пример. Бронь на 18.00 29.08. При отмене до 18.00 27.08 возврат составит 100% стоимости, при отмене в промежуток от 18:01 27.08 до 18:00 28.08 - 50% стоимости. При отмене позже  - 10% стоимости</p>
          <h2>Правила отмены бронирования залов:</h2>
          <p>Отмена доступна онлайн в профиле пользователя. При отмене более, чем за 14 дней до даты бронирования, возврат составит 100% от стоимости брони. При отмене менее, чем за 14 дней до наступления даты бронирования, возврата стоимости нет.</p>
        </div>
      </div>
    </div>
  );
}

LoginPage.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  onRegister: PropTypes.func.isRequired,
  onLogin: PropTypes.func.isRequired,
  isShowRegister: PropTypes.bool.isRequired,
  onRecoverPassword: PropTypes.func.isRequired,
  onShowPasswordLogin: PropTypes.func.isRequired,
  isShowPasswordLogin: PropTypes.bool.isRequired,
  onShowPasswordReg: PropTypes.func.isRequired,
  isShowPasswordReg: PropTypes.bool.isRequired,
};

export default LoginPage;
