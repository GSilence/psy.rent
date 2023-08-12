import React, { useState, useEffect } from 'react';
import Cookies from 'universal-cookie';
import PropTypes from 'prop-types';
import md5 from 'md5';
import dayjs from 'dayjs';
import { withRouter } from 'react-router';
import { routes } from '../../utils/routes';
import {
  auth, register,
} from '../../utils/http';
import Notification from '../../components/Notification/Notification';
import LoginPage from './LoginPage';


const cookies = new Cookies();
function LoginModule({ history }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isShowError, setIsShowError] = useState(false);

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
          cookies.set('token', rsp.token, { maxAge: 60 * 60 * 24 });
          cookies.set('userId', rsp.userId, { maxAge: 60 * 60 * 24 });
          cookies.set('role', rsp.role, { maxAge: 60 * 60 * 24 });
          history.push(routes.profile);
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

    if (!email || !phone || !firstName) {
      setIsShowError(true);
      return;
    }
    setIsLoading(true);
    register({
      email, phone, firstName, createDate: dayjs().format('YYYY-MM-DD'),
    })
      .then((rsp) => {
        if (rsp.code === 'success') {
          setIsLoading(false);
        }
        if (rsp.code === 'error') {
          setIsLoading(false);
          setIsShowError(true);
        }
      });
  };

  return (
    <>
      <LoginPage
        onLogin={onLogin}
        onRegister={onRegister}
        isLoading={isLoading}
      />
      <Notification isError={isShowError} handleClose={setIsShowError} />
    </>
  );
}

LoginModule.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(LoginModule);
