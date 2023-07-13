import React from 'react';
import { Form } from 'antd';
import PropTypes from 'prop-types';
import 'react-phone-input-2/lib/style.css';
import './LoginDesktop.css';
import CustomButton from '../../../components/CustomButton/CustomButton';
import CustomInput from '../../../components/CustomInput/CustomInput';
import CustomInputPassword from '../../../components/CustomInputPassword/CustomInputPassword';
import registerLogo from '../../../assets/images/register.svg';


function LoginDesktop({
  loginFormRef, onLogin, isLoading,
}) {
  return (
    <div className="loginDesktop-wrapper">
      <div className="loginDesktop-wrapper-part" style={{ width: '30%' }}>
        <div className="loginDesktop-card" style={{ boxShadow: 'none' }}>
          <div className="loginDesktop-card-inner" style={{ justifyContent: 'center' }}>
            <div className="loginDesktop-no-card-title">Добро Пожаловать!</div>
            <div className="loginDesktop-no-card-subTitle">Рады снова вас видеть в нашем сервисе!</div>
            <Form ref={loginFormRef}>
              <CustomInput label="E-mail" placeholder="E-mail" fieldName="email" isDisabled={isLoading} />
              <CustomInputPassword label="Пароль" placeholder="Пароль" fieldName="password" isDisabled={isLoading} />
            </Form>
            <CustomButton type="primary" text="Войти" onClick={onLogin} />
          </div>
        </div>
      </div>
      <div className="loginDesktop-wrapper-part">
        <div className="loginDesktop-card">
          <div className="loginDesktop-card-inner">
            <img src={registerLogo} alt="register" className="loginDesktop-image" />
          </div>
        </div>
      </div>
    </div>
  );
}

LoginDesktop.propTypes = {
  loginFormRef: PropTypes.shape().isRequired,
  onLogin: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
};

export default LoginDesktop;
