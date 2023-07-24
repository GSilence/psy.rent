/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import PropTypes from 'prop-types';
import './Register.css';


function Register({
  onRegister, isLoading, switchPage,
}) {
  return (
    <div className="registerDesktop-wrapper">

      <div className="registerDesktop-wrapper-part">
        <div className="registerDesktop-card">
          <div className="registerDesktop-card-inner">
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="registerDesktop-card-title">
                Уже есть аккаунт?
              </div>
              <div className="registerDesktop-card-subTitle">
                Авторизуйтесь, чтобы начать пользоваться сервисом
              </div>
              <div style={{
                display: 'flex', flexDirection: 'row', justifyContent: 'center', marginTop: '10px',
              }}
              >
                <div onClick={switchPage}>Вход</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="registerDesktop-wrapper-part" style={{ width: '30%' }}>
        <div className="registerDesktop-card" style={{ boxShadow: 'none' }}>
          <div className="registerDesktop-card-inner" style={{ justifyContent: 'center' }}>
            <div className="registerDesktop-no-card-title">Создать аккаунт!</div>
            <div className="registerDesktop-no-card-subTitle">Зарегистрируйтесь, чтобы начать пользоваться сервисом!</div>
            <div>firstName</div>
            <input className="typical-form__input" type="text" id="register-firstName" disabled={isLoading} />
            <div>email</div>
            <input className="typical-form__input" type="text" id="register-email" disabled={isLoading} />
            <div>phone</div>
            <input className="typical-form__input" type="text" id="register-phone" disabled={isLoading} />
            <div className="registerDesktop-sopd">
              <span style={{ marginRight: '2px' }}>Нажимая зарегистрироваться вы соглашаетесь с </span>
            </div>
            <div onClick={onRegister}>Зарегистрироваться</div>
          </div>
        </div>
      </div>

    </div>
  );
}

Register.propTypes = {
  onRegister: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
  switchPage: PropTypes.func.isRequired,
};

export default Register;
