import React, { useState, useEffect } from 'react';
import Cookies from 'universal-cookie';
import PropTypes from 'prop-types';
import md5 from 'md5';
import dayjs from 'dayjs';
import { withRouter } from 'react-router';
import { routes } from '../../utils/routes';
import {
  auth, register, requestRecoverPassword,
} from '../../utils/http';
import Notification from '../../components/Notification/Notification';
import LoginPage from './LoginPage';
import RecoverPassword from './RecoverPassword';


const cookies = new Cookies();
function LoginModule({ history }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isShowError, setIsShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isShowRegister, setIsShowRegister] = useState(true);
  const [isShowSuccessRegister, setIsShowSuccessRegister] = useState(false);
  const [isShowRecoverPassword, setIsShowRecoverPassword] = useState(false);
  const [isShowPasswordLogin, setIsShowPasswordLogin] = useState(false);
  const [isShowPasswordReg, setIsShowPasswordReg] = useState(false);

  useEffect(() => {
    if (cookies.get('token')) {
      history.push(routes.profile);
    }
  }, []);

  const onLogin = () => {
    const email = document.getElementById('login-email')?.value || null;
    const password = document.getElementById('login-password')?.value || null;

    if (!email || !password) {
      setIsShowError(true);
      return;
    }
    setIsLoading(true);
    auth({ email, password: md5(password), createDate: dayjs().format('YYYY-MM-DD') })
      .then((rsp) => {
        if (rsp.code === 'success') {
          cookies.set('token', rsp.token, { maxAge: 60 * 60 * 24 * 30 });
          cookies.set('userId', rsp.userId, { maxAge: 60 * 60 * 24 * 30 });
          cookies.set('role', rsp.role, { maxAge: 60 * 60 * 24 * 30 });
          cookies.set('isInfoViewed', rsp.isInfoViewed, { maxAge: 60 * 60 * 24 * 30 });
          history.push({
            pathname: routes.profile,
            state: { isLogin: true },
          });
        }
        if (rsp.code === 'error') {
          setIsLoading(false);
          setIsShowError(true);
        }
      });
  };

  const onRegister = () => {
    const email = document.getElementById('register-email')?.value || null;
    const phone = document.getElementById('register-phone')?.value || null;
    const firstName = document.getElementById('register-firstName')?.value || null;
    const lastName = document.getElementById('register-lastName')?.value || null;
    const password = document.getElementById('register-password')?.value || null;

    if (!email || !phone || !firstName || !lastName || !password) {
      setIsShowError(true);
      setErrorMessage('Ошибка. Заполните все поля');
      return;
    }
    setIsLoading(true);
    register({
      email, phone, firstName, createDate: dayjs().format('YYYY-MM-DD'), password, lastName,
    })
      .then((rsp) => {
        setIsLoading(false);
        if (rsp.code === 'error email') {
          setIsShowError(true);
          setErrorMessage('Ошибка. Пользователь с таким email уже зарегистрирован');
        }
        if (rsp.code === 'error phone') {
          setIsShowError(true);
          setErrorMessage('Ошибка. Пользователь с таким телефоном уже зарегистрирован');
        }
        if (rsp.code === 'success') {
          setIsShowRegister(false);
          setIsShowSuccessRegister(true);
        }
      });
  };

  const onSaveRecoverPassword = () => {
    const email = document.getElementById('recover-email')?.value || null;
    requestRecoverPassword({ email })
      .then(() => setIsShowRecoverPassword(false));
  };

  return (
    <>
      <LoginPage
        isShowPasswordLogin={isShowPasswordLogin}
        onShowPasswordLogin={() => setIsShowPasswordLogin(!isShowPasswordLogin)}
        isShowPasswordReg={isShowPasswordReg}
        onShowPasswordReg={() => setIsShowPasswordReg(!isShowPasswordReg)}
        onLogin={onLogin}
        onRegister={onRegister}
        isLoading={isLoading}
        isShowRegister={isShowRegister}
        onRecoverPassword={() => setIsShowRecoverPassword(true)}
      />
      <Notification isError={isShowError} handleClose={setIsShowError} errorMessage={errorMessage} />
      <Notification isSuccess={isShowSuccessRegister} handleClose={() => setIsShowSuccessRegister(false)} />
      {isShowRecoverPassword && <RecoverPassword onSave={onSaveRecoverPassword} onClose={() => setIsShowRecoverPassword(false)} />}
    </>
  );
}

LoginModule.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(LoginModule);
