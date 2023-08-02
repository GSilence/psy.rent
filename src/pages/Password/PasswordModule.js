import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { get } from 'lodash';
import dayjs from 'dayjs';
import md5 from 'md5';
import { withRouter } from 'react-router';
import Password from './Password';
import { routes } from '../../utils/routes';
import { setPassword } from '../../utils/http';
import Loader from '../../components/Loader/Loader';
import Notification from '../../components/Notification/Notification';


function PasswordModule({ history }) {
  const [isLoading, setIsLoading] = useState(false);
  const [code, setCode] = useState(null);
  const [isShowError, setIsShowError] = useState(false);

  useEffect(() => {
    const setPasswordCode = get(history, 'location.pathname', '').split('/')[2];
    setCode(setPasswordCode);
  }, []);

  const onSetPassword = () => {
    const password = document.getElementById('password-password')?.value || null;
    const passwordRepeat = document.getElementById('password-passwordRepeat')?.value || null;

    if (!password) {
      setIsShowError(true);
      return;
    }
    if (!passwordRepeat) {
      setIsShowError(true);
      return;
    }
    if (password !== passwordRepeat) {
      setIsShowError(true);
      return;
    }
    setIsLoading(true);
    setPassword({ inputCode: code, password: md5(password), createDate: dayjs().format('YYYY-MM-DD') })
      .then((rsp) => {
        if (rsp.code === 'success') {
          history.push(routes.login);
        }
        if (rsp.code === 'error') {
          setIsLoading(false);
          setIsShowError(true);
        }
      });
  };

  return (
    <>
      <Password
        onSetPassword={onSetPassword}
        isLoading={isLoading}
      />
      {isLoading && <Loader />}
      <Notification isError={isShowError} handleClose={setIsShowError} />
    </>
  );
}

PasswordModule.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(PasswordModule);
