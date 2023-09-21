/* eslint-disable react/no-array-index-key */
/* eslint-disable no-nested-ternary */
/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable no-undef */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/button-has-type */
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import getRole from '../../utils/getRole';
import roles from '../../utils/roleOptions';
import TopUp from '../../components/TopUp/TopUp';


function UsersPage({
  paginationCurrent, paginationTotal, onPaginationClick, users, onSelectUser, onSearchByText, selectedRole, onSelectRole, handleKeyDown,
  onShowUserLogs, onTopUp,
}) {
  const [topUpUserId, setTopUpUserId] = useState(null);

  const onSaveTopUp = (obj) => {
    onTopUp(obj);
    setTopUpUserId(null);
  };

  return (
    <div className="content">
      <div className="content-wrapper">
        <div className="tabs-content">
          <div className="tabs-content__item tabs-content__btn-create action-common" onClick={() => onSelectUser({ isNew: true })}> </div>
          {roles.map((role) => (
            <a className={`tabs-content__item ${role.id === selectedRole ? 'active' : ''}`} key={role.id} onClick={() => onSelectRole(role.id)}>{role.name}</a>
          ))}
        </div>
        <div className="content__common-header">
          <h2 className="h2_common">Пользователи</h2>
          <div className="search-area">
            <input className="search-area__input" type="text" placeholder="Введите имя пользователя" id="user-search" onKeyDown={handleKeyDown} />
            <button className="search-area__btn" onClick={onSearchByText}>Искать</button>
          </div>
        </div>
        <div className="history-list__wrapper">
          <div className="profile-list">
            {users.map((user) => (
              <div className={`profile-list__item ${user.isBlocked ? 'profile-list__bloked' : user.isActive ? 'profile-list__active' : 'profile-list__notactive'}`} key={user.id}>
                <div className="profile-list__object">
                  <div className="profile-list__subtitle">{getRole(user.role).name}</div>
                  <div className="profile-list__object-1 editable">{`${user.lastName} ${user.firstName}`}</div>
                  <div className="profile-list__object-2">{user.lastActivityDate ? user.lastActivityDate.format('DD.MM.YYYY HH:mm:ss') : '-'}</div>
                  <div className="profile-list__btns">
                    <div className="profile-list__icon action-common" data-popup-data="jsdata__btn-edit-user" onClick={() => onSelectUser(user)} />
                    <div className="profile-list__statistics" onClick={() => onShowUserLogs(user)} />
                    <div className="profile-list__top-up action-common" onClick={() => setTopUpUserId(user.id)} />
                  </div>
                </div>
                <div className="profile-list__object">
                  <div className="profile-list__subtitle">Контакты</div>
                  <div className="profile-list__object-1 editable">{user.phone}</div>
                  <div className="profile-list__object-2 profile-list__object-email editable" title="mail@gmail.com">{user.email}</div>
                </div>

                {user.balances.map((balance) => (
                  <div className="profile-list__account" key={balance.id}>
                    <div className="profile-list__subtitle">{balance.location?.name}</div>
                    <div className={`profile-list__money ${balance.sum < 0 ? 'profile-list__money-down' : 'profile-list__money-up'}`}>
                      {`${balance.sum > 0 ? '+' : ''} ${balance.sum}`}
                      <span>₽</span>
                    </div>
                    <div className="profile-list__discount">{balance.discountPercent ? `${balance.discountPercent}%` : balance.discountFixed}</div>
                  </div>
                ))}

                <div className="history-list__info">
                  <div className="profile-list__subtitle">Событие</div>
                  <div className="history-list__info-1">
                    Комментарий
                  </div>
                  <div className="history-list__info-2 editable">
                    {user.comment}
                  </div>
                </div>
                <div className="profile-list__delete" />
                <div className="profile-list__price">
                  <div className="profile-list__subtitle">Общий баланс</div>
                  <div className={`profile-list__price-1 ${user.totalBalance < 0 ? 'profile-list__money-down' : 'profile-list__money-up'}`}>
                    {user.totalBalance}
                    <span>₽</span>
                  </div>
                </div>
              </div>
            ))}

            {paginationTotal > 0 && (
            <div className="pagination">
              {paginationCurrent === 1 && <span className="pagination__item pagination__item-prev disable" />}
              {paginationCurrent !== 1 && <a className="pagination__item pagination__item-prev" onClick={() => onPaginationClick('left')} />}

              {Array(paginationTotal).fill(0).map((_, index) => {
                if (paginationCurrent === index + 1) {
                  return <span className="pagination__item active" key={index}>{index + 1}</span>;
                }
                return <a className="pagination__item" onClick={() => onPaginationClick(index + 1)} key={index}>{index + 1}</a>;
              })}

              {paginationCurrent === paginationTotal && <span className="pagination__item pagination__item-next disable" />}
              {paginationCurrent !== paginationTotal && <a className="pagination__item pagination__item-next" onClick={() => onPaginationClick('right')} />}
            </div>
            )}

          </div>
        </div>
      </div>

      {topUpUserId && <TopUp onClose={() => setTopUpUserId(null)} onSave={(obj) => onSaveTopUp(obj)} userId={topUpUserId} />}
    </div>
  );
}


UsersPage.propTypes = {
  onPaginationClick: PropTypes.func.isRequired,
  paginationTotal: PropTypes.number.isRequired,
  paginationCurrent: PropTypes.number.isRequired,
  users: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  onSelectUser: PropTypes.func.isRequired,
  onSearchByText: PropTypes.func.isRequired,
  selectedRole: PropTypes.string.isRequired,
  onSelectRole: PropTypes.func.isRequired,
  handleKeyDown: PropTypes.func.isRequired,
  onShowUserLogs: PropTypes.func.isRequired,
  onTopUp: PropTypes.func.isRequired,
};


export default UsersPage;
