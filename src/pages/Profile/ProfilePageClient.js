/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import PropTypes from 'prop-types';
import { routes } from '../../utils/routes';


function ProfilePageClient({
  user, onEdit, onSave, onCancel, bookings, onRedirect,
}) {
  return (
    <div className="content">
      <div className="content-wrapper">
        <div className="client-header profile-header">
          <img className="profile-ava" src={user.logoURL} alt="Имя клиента" />
          <div className="profile-foto">
            <div className="profile-foto__fullname editable">{user.fullName}</div>
            <div className="profile-foto__email editable">{user.email}</div>
            <div className="profile-foto__phone editable">{user.phone}</div>
          </div>
          <div className="btn btn_border btn_edit btn_rounded btn_right" onClick={onEdit}>Редактировать</div>
        </div>
        <div className="profile-wrapper">
          <div className="progile-near">
            <h2 className="h2_common">Ближайшие записи</h2>
            {bookings.map((b) => (
              <div className="near-item" key={b.id}>
                <div className="near-item__date">
                  <span>{b.date.format('dd')}</span>
                  {b.date.format('DD')}
                </div>
                <div className="near-item__param">
                  <div className="near-item__time">{`${b.time}-`}</div>
                  <div className="near-item__price">{`${b.cost}₽`}</div>
                </div>
                <div className="near-item__place">
                  <div className="near-item__place-1">{b.room?.locationName}</div>
                  <div className="near-item__place-2">{b.room?.name}</div>
                </div>
              </div>
            ))}
            <a className="progile-near__link link link_border" onClick={() => onRedirect(routes.calendar)}>Перейти к календарю</a>
          </div>
          {/* <div className="profile-balance__wrapper">
            <h2 className="h2_common">Баланс</h2>
            <div className="profile-balance">
              <div className="profile-balance__adress">
                <div className="profile-balance__title">
                  <h3>Вознесенский</h3>
                  <div className="balance">
                    10000
                    <span>₽</span>
                  </div>
                </div>
                <p>Вознесенский переулок, дом 20, строение 3</p>
              </div>
              <div className="profile-balance__adress">
                <div className="profile-balance__title">
                  <h3>МИГиП</h3>
                  <div className="balance">
                    5240
                    <span>₽</span>
                  </div>
                </div>
                <p>Старомонетный переулок, дом 9, строение 2</p>
              </div>
            </div>
            <a className="profile-balance__link link link_border" href="history-client.html">История записей и изменений баланса</a>
          </div> */}
        </div>
      </div>
    </div>
  );
}


ProfilePageClient.propTypes = {
  user: PropTypes.shape().isRequired,
  onEdit: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  bookings: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  onRedirect: PropTypes.func.isRequired,
};

// ProfilePageClient.defaultProps = {
//   selectedLocation: null,
// };


export default ProfilePageClient;
