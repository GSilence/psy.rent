import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { get } from 'lodash';
import dayjs from 'dayjs';
import { withRouter } from 'react-router';
import Password from './Password';
import { routes } from '../../utils/routes';
import { setPassword } from '../../utils/http';


function PasswordModule({ history }) {
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState(null);
  const [isShowPassword, setIsShowPassword] = useState(false);

  useEffect(() => {
    const setPasswordCode = get(history, 'location.pathname', '').split('/')[2];
    setCode(setPasswordCode);
  }, []);

  const onSetPassword = () => {
    const password = document.getElementById('password-password')?.value || null;
    const passwordRepeat = document.getElementById('password-passwordRepeat')?.value || null;

    if (!password) {
      return;
    }
    if (!passwordRepeat) {
      return;
    }
    if (password !== passwordRepeat) {
      return;
    }
    setLoading(true);
    setPassword({ inputCode: code, password, createDate: dayjs().format('YYYY-MM-DD') })
      .then((rsp) => {
        if (rsp.code === 'success') {
          history.push(routes.login);
        }
        if (rsp.code === 'error') {
          setLoading(false);
        }
      });
  };

  return (
    <Password
      onSetPassword={onSetPassword}
      isLoading={loading}
      isShowPassword={isShowPassword}
      onShowPassword={() => setIsShowPassword(!isShowPassword)}
    />
  );
}

PasswordModule.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(PasswordModule);
