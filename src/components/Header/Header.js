/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState } from 'react';
import { config } from '../../utils/config';


function Header() {
  const [isMobile] = useState(window.innerWidth <= config.mobileWidth);

  if (isMobile) {
    return <div />;
  }
  return (
    <div className="header-inside">
      <div className="header-inside__logo" />
      <div className="header-inside__content">Управление календарем</div>
      <div className="send-money action-common" data-popup-data="jsdata__top-up-account"><a href="#" title="Пополнить счет" /></div>
      <ul className="sub-menu">
        <li className="stop-work"><a href="#" title="Остановить операции" /></li>
        <li className="stop-full"><a href="#" title="Заморозить сайт" /></li>
        <li className="logout"><a href="/" /></li>
      </ul>
    </div>
  );
}


export default Header;
