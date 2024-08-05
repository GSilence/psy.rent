/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/button-has-type */
/* eslint-disable max-len */
import React from 'react';
import PropTypes from 'prop-types';
import Rules from '../../components/Rules/Rules';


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
        <Rules />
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
