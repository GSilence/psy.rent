/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import PropTypes from 'prop-types';
import './Login.css';


function LoginDesktop({
  onLogin, isLoading, switchPage,
}) {
  return (
    <div className="loginDesktop-wrapper">
      <div className="loginDesktop-wrapper-part" style={{ width: '30%' }}>
        <div className="loginDesktop-card" style={{ boxShadow: 'none' }}>
          <div className="loginDesktop-card-inner" style={{ justifyContent: 'center' }}>
            <div className="loginDesktop-no-card-title">Добро Пожаловать!</div>
            <div className="loginDesktop-no-card-subTitle">Рады снова вас видеть в нашем сервисе!</div>
            <div>email</div>
            <input className="typical-form__input" type="text" id="login-email" disabled={isLoading} />
            <div>password</div>
            <input className="typical-form__input" type="text" id="login-password" disabled={isLoading} />
            <div onClick={onLogin}>Войти</div>
          </div>
        </div>
      </div>
      <div className="loginDesktop-wrapper-part">
        <div className="loginDesktop-card">
          <div className="loginDesktop-card-inner">
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="loginDesktop-card-title">
                Еще нет аккаунта?
              </div>
              <div className="loginDesktop-card-subTitle">
                Начните пользоваться сервисом после регистрации
              </div>
              <div style={{
                display: 'flex', flexDirection: 'row', justifyContent: 'center', marginTop: '10px',
              }}
              >
                <div onClick={switchPage}>Регистрация</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

LoginDesktop.propTypes = {
  onLogin: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
  switchPage: PropTypes.func.isRequired,
};

export default LoginDesktop;
