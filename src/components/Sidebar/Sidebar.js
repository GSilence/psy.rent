/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { get } from 'lodash';
import Cookies from 'universal-cookie';
import { withRouter } from 'react-router';
import PropTypes from 'prop-types';
import { routes } from '../../utils/routes';
import getRole from '../../utils/getRole';


const cookies = new Cookies();
function Sidebar({ history }) {
  let buttons = [];
  if (getRole()?.value === 'client' || getRole()?.value === 'trainer') {
    buttons = [
      { route: routes.profile, name: 'Профиль' },
      { route: routes.calendar, name: 'Бронирования' },
      { route: routes.logs, name: 'История' },
      { route: routes.support, name: 'Поддержка' },
      { route: routes.rules, name: 'Правила' },
    ];
  }
  if (getRole()?.value === 'manager' || getRole()?.value === 'admin') {
    buttons = [
      { route: routes.profile, name: 'Профиль' },
      { route: routes.calendar, name: 'Календарь' },
      { route: routes.payment, name: 'Платежи за день' },
      { route: routes.location, name: 'Помещения' },
      { route: routes.users, name: 'Пользователи' },
      { route: routes.logs, name: 'Статистика и логи' },
      { route: routes.support, name: 'Поддержка' },
    ];
  }


  const handleButtonClick = (route) => {
    const menu = document.getElementById('sideZone');
    menu.classList.remove('active');
    document.body.classList.remove('overflow');
    history.push(route);
  };
  const pathname = get(history, 'location.pathname', '');
  const isVisible = ![routes.login, routes.password].includes(`/${pathname.split('/')[1]}`);

  if (!isVisible || !cookies.get('token')) {
    return null;
  }
  return (
    <div className="side-zone" id="sideZone">
      <ul className="sidemenu">
        {buttons.map((b) => (
          <li
            className={`sidemenu__li sidemenu__${b.route.split('/')[1]}`}
            key={b.route}
            style={{ cursor: 'pointer' }}
            onClick={() => handleButtonClick(b.route)}
          >
            <a className={pathname === b.route ? 'active' : ''}>
              <span>{b.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}


Sidebar.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(Sidebar);

