/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState } from 'react';
import { get } from 'lodash';
import { withRouter } from 'react-router';
import PropTypes from 'prop-types';
import { config } from '../../utils/config';
import { routes } from '../../utils/routes';


function Sidebar({ history }) {
  const [isMobile] = useState(window.innerWidth <= config.mobileWidth);

  const buttons = [
    { route: routes.profile, name: 'Профиль' },
    { route: routes.calendar, name: 'Календарь' },
    { route: routes.payment, name: 'Платежи за день' },
    { route: routes.location, name: 'Помещения' },
    { route: routes.users, name: 'Пользователи' },
    { route: routes.logs, name: 'Статистика и логи' },
    { route: routes.support, name: 'Поддержка' },
  ];

  const handleButtonClick = (route) => history.push(route);
  const pathname = get(history, 'location.pathname', '');

  if (isMobile) {
    return <div />;
  }
  return (
    <div className="side-zone">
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

