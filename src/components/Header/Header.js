/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState } from 'react';
import { get } from 'lodash';
import Cookies from 'universal-cookie';
import dayjs from 'dayjs';
import { withRouter } from 'react-router';
import PropTypes from 'prop-types';
import { routes } from '../../utils/routes';
import { logout } from '../../utils/http';
import getRole from '../../utils/getRole';
import TopUp from '../TopUp/TopUp';


const cookies = new Cookies();
function Header({ history }) {
  const [isShowTopUp, setIsShowTopUp] = useState(false);
  const pathname = get(history, 'location.pathname', '');
  const isVisible = ![routes.login, routes.password].includes(`/${pathname.split('/')[1]}`);

  const onLogout = () => {
    logout({ token: cookies.get('token'), createDate: dayjs().format('YYYY-MM-DD') })
      .then(() => {
        cookies.remove('token');
        cookies.remove('userId');
        cookies.remove('role');
        history.push(routes.login);
      });
  };

  let routeName = '';
  if (getRole()?.value === 'client' || getRole()?.value === 'trainer') {
    routeName = [
      { route: routes.profile, name: 'Профиль' },
      { route: routes.calendar, name: 'Бронирования' },
      { route: routes.logs, name: 'История' },
      { route: routes.support, name: 'Поддержка' },
    ].find((r) => r.route === pathname)?.name;
  }
  if (getRole()?.value === 'manager' || getRole()?.value === 'admin') {
    routeName = [
      { route: routes.profile, name: 'Профиль' },
      { route: routes.calendar, name: 'Календарь' },
      { route: routes.payment, name: 'Платежи за день' },
      { route: routes.location, name: 'Помещения' },
      { route: routes.users, name: 'Пользователи' },
      { route: routes.logs, name: 'Статистика и логи' },
      { route: routes.support, name: 'Поддержка' },
    ].find((r) => r.route === pathname)?.name;
  }

  const onSave = () => {
    if (pathname === routes.users) {
      window.location.reload();
    }
  };

  if (!isVisible || !cookies.get('token')) {
    return null;
  }
  return (
    <>
      <div className="header-inside">
        <div className="modal-change">
          <div className="modal-change__wrapper">
            <h3>Уважаемые коллеги, уведомляем вас об изменении стоимости аренды залов ДЛЯ ГРУППОВОЙ РАБОТЫ в 2025 году!</h3>
            <p>С 1 февраля 2025 года будут действовать следующие цены:</p>
            <ul>
              <li>Залы для групповой работы площадью от 24 кВ метров (№ 3, 9, 17) - 950 руб/час</li>
              <li>Залы для групповой работы площадью от 40 кВ метров (№ 5, 7, 11, 15) - 1100 руб/час</li>
              <li>Зал для мероприятий 58 кВ метров (№ 18) - 1400 руб/час</li>
              <li>Зал для мероприятий 98 кВ метров (№ 18 + № 19) - 2400 руб/час</li>
            </ul>
            <p>Стоимость аренды кабинетов и всех вышеуказанных залов для индивидуальной работы до 3х человек останется прежней</p>
            <span className="modal-change__close">Ознакомлен(а)</span>
          </div>
        </div>
        <div className="header-inside__logo" />
        <div className="header-inside__content">{routeName}</div>
        {getRole()?.value !== 'client' && <div className="send-money action-common" data-popup-data="jsdata__top-up-account" onClick={() => setIsShowTopUp(true)}><a title="Пополнить счет" /></div>}
        <ul className="sub-menu">
          <li className="open-mobile"><a href="#" title="Мобильное меню" /></li>
          <li className="stop-work"><a href="#" title="Остановить операции" /></li>
          <li className="logout"><a onClick={onLogout} /></li>
        </ul>
      </div>
      {isShowTopUp && <TopUp onClose={() => setIsShowTopUp(false)} onSave={onSave} />}
    </>
  );
}


Header.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(Header);
