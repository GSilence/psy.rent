/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { get } from 'lodash';
import Cookies from 'universal-cookie';
import dayjs from 'dayjs';
import { withRouter } from 'react-router';
import PropTypes from 'prop-types';
import { routes } from '../../utils/routes';
import { logout } from '../../utils/http';


const cookies = new Cookies();
function Header({ history }) {
  const pathname = get(history, 'location.pathname', '');
  const isVisible = ![routes.login, routes.password].includes(`/${pathname.split('/')[1]}`);

  const onLogout = () => {
    logout({ token: cookies.get('token'), createDate: dayjs().format('YYYY-MM-DD') })
      .then(() => {
        cookies.set('token', null);
        cookies.set('userId', null);
        cookies.set('role', null);
        history.push(routes.login);
      });
  };

  if (!isVisible || !cookies.get('token')) {
    return null;
  }
  return (
    <div className="header-inside">
      <div className="header-inside__logo" />
      <div className="header-inside__content">Управление календарем</div>
      <div className="send-money action-common" data-popup-data="jsdata__top-up-account"><a href="#" title="Пополнить счет" /></div>
      <ul className="sub-menu">
        <li className="stop-work"><a href="#" title="Остановить операции" /></li>
        <li className="stop-full"><a href="#" title="Заморозить сайт" /></li>
        <li className="logout"><a onClick={onLogout} /></li>
      </ul>
    </div>
  );
}


Header.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(Header);
