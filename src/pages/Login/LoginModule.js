import React, { useState, useRef, useEffect } from 'react';
import Cookies from 'universal-cookie';
import PropTypes from 'prop-types';
import { notification } from 'antd';
import { withRouter } from 'react-router';
import { config } from '../../utils/config';
import LoginDesktop from './Desktop/LoginDesktop';
import { routes } from '../../utils/routes';
import { login } from '../../utils/http';


const cookies = new Cookies();
function LoginModule({ history }) {
  const [isMobile] = useState(window.innerWidth <= config.mobileWidth);
  const [loading, setLoading] = useState(false);
  const loginFormRef = useRef(null);

  useEffect(() => {
    if (cookies.get('token')) {
      history.push(routes.games);
    }
  }, []);

  const onLogin = () => {
    loginFormRef.current.validateFields()
      .then((values) => {
        if (!values.email || !values.password) {
          notification.error({ message: 'Ошибка', description: 'заполните обязательные поля' });
          return;
        }
        setLoading(true);
        login(values.email, values.password)
          .then((rsp) => {
            if (rsp.token) {
              cookies.set('token', rsp.token, { maxAge: 60 * 60 * 24 });
              history.push(routes.dashboard);
            } else {
              setLoading(false);
              notification.error({ message: 'Ошибка', description: 'Ошибка авторизации' });
            }
          });
      })
      .catch(() => notification.error({ message: 'Ошибка', description: 'Что-то пошло не так' }));
  };

  if (isMobile) {
    return <div />;
  }
  return (
    <LoginDesktop
      loginFormRef={loginFormRef}
      onLogin={onLogin}
      isLoading={loading}
    />
  );
}

LoginModule.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(LoginModule);
