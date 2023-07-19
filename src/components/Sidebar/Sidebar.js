/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState } from 'react';
import { config } from '../../utils/config';


function Sidebar() {
  const [isMobile] = useState(window.innerWidth <= config.mobileWidth);

  if (isMobile) {
    return <div />;
  }
  return (
    <div className="side-zone">
      <ul className="sidemenu">
        <li className="sidemenu__li sidemenu__profile"><a href="manager.html"><span>Профиль</span></a></li>
        <li className="sidemenu__li sidemenu__calendar"><a href="admin-booked.html" className="active"><span>Календарь</span></a></li>
        <li className="sidemenu__li sidemenu__payment"><a href="history-manager.html"><span>Платежи за день</span></a></li>
        <li className="sidemenu__li sidemenu__location"><a href="location.html"><span>Помещения</span></a></li>
        <li className="sidemenu__li sidemenu__users"><a href="user-lists.html"><span>Пользователи</span></a></li>
        <li className="sidemenu__li sidemenu__logs"><a href="statistics.html"><span>Статистика и логи</span></a></li>
        <li className="sidemenu__li sidemenu__support"><a href="#"><span>Поддержка</span></a></li>
      </ul>
    </div>
  );
}


export default Sidebar;
