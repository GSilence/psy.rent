import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { get } from 'lodash';
import dayjs from 'dayjs';
import { withRouter } from 'react-router';
import Password from './Password';
import { routes } from '../../utils/routes';
import { setPassword } from '../../utils/http';
import Loader from '../../components/Loader/Loader';


function PasswordModule({ history }) {
  const [isLoading, setIsLoading] = useState(false);

  const onSetPassword = (code) => {
    setIsLoading(true);
    setPassword({ inputCode: code, createDate: dayjs().format('YYYY-MM-DD') })
      .then(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    const setPasswordCode = get(history, 'location.pathname', '').split('/')[2];
    onSetPassword(setPasswordCode);
  }, []);

  const onRedirect = () => {
    history.push(routes.profile);
  };

  return (
    <>
      <Password onRedirect={onRedirect} />
      {isLoading && <Loader />}
    </>
  );
}

PasswordModule.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(PasswordModule);
