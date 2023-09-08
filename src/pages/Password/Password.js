/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import PropTypes from 'prop-types';
import './Password.css';


function Password({
  onSetPassword, isLoading, isShowPassword, onShowPassword,
}) {
  return (
    <div className="passwordDesktop-wrapper">
      <div className="passwordDesktop-wrapper-part" style={{ width: '100%' }}>
        <div className="passwordDesktop-card" style={{ boxShadow: 'none' }}>
          <div className="passwordDesktop-card-inner" style={{ justifyContent: 'center' }}>
            <div className="passwordDesktop-no-card-title">Добро Пожаловать!</div>
            <div className="passwordDesktop-no-card-subTitle">Установите новый пароль!</div>
            <div style={{ position: 'relative' }}>
              <input className="typical-form__input" type={isShowPassword ? 'text' : 'password'} id="password-password" disabled={isLoading} />
              <a
                onClick={onShowPassword}
                style={{
                  position: 'absolute', top: '40%', right: '3%', fontSize: '11px', color: '#0074cc',
                }}
              >
                {isShowPassword ? 'скрыть' : 'показать'}
              </a>
            </div>
            <input className="typical-form__input" type={isShowPassword ? 'text' : 'password'} id="password-passwordRepeat" disabled={isLoading} style={{ margin: '10px 0px' }} />
            <a className="action-close btn btn_yes btn_full" onClick={onSetPassword}>Изменить пароль</a>
          </div>
        </div>
      </div>
    </div>
  );
}

Password.propTypes = {
  onSetPassword: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
  isShowPassword: PropTypes.bool.isRequired,
  onShowPassword: PropTypes.func.isRequired,
};

export default Password;
