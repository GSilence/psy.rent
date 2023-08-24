/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { routes } from '../../utils/routes';
import userDefaultLogo from '../../assets/images/defaultuserlogo.jpg';


function ProfilePageClient({
  user, onEdit, bookings, onRedirect, balance, isEdit,
}) {
  useEffect(() => {
    const fileInput = document.getElementById('profile-logo');
    if (fileInput) {
      fileInput.addEventListener('change', (event) => {
        const { files } = event.target;
        const file = files[0];
        const reader = new FileReader();
        const imgtag = document.getElementById('profile-img');

        reader.onload = (e) => {
          imgtag.src = e.target.result;
        };

        if (file) {
          reader.readAsDataURL(file);
        }
      });
    }
  }, []);
  return (
    <div className="content">
      <div className="content-wrapper">
        <div className="client-header profile-header">
          <div style={{
            width: '120px', height: '120px', position: 'relative',
          }}
          >
            <img id="profile-img" className="profile-ava" src={user?.logo?.urlLink ? user.logo.urlLink : userDefaultLogo} alt="Имя клиента" />
            <input
              id="profile-logo"
              type="file"
              style={{
                position: 'absolute', top: 0, left: 0, zIndex: 2, width: '120px', height: '120px', opacity: 0, cursor: 'pointer', display: isEdit ? 'block' : 'none',
              }}
            />
          </div>
          {!isEdit && (
          <div className="profile-foto">
            <div className="profile-foto__fullname">{user.fullName}</div>
            <div className="profile-foto__email">{user.email}</div>
            <div className="profile-foto__phone">{user.phone}</div>
          </div>
          )}
          {isEdit && (
            <div className="profile-foto">
              <input className="profile-foto__fullname edit" defaultValue={user.fullName} id="profile-fullName" />
              <input className="profile-foto__email edit" defaultValue={user.email} id="profile-email" />
              <input className="profile-foto__phone edit" defaultValue={user.phone} id="profile-phone" />
            </div>
          )}
          <div className="btn btn_border btn_edit btn_rounded btn_right" onClick={onEdit}>{isEdit ? 'Сохранить' : 'Редактировать'}</div>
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
          <div className="profile-balance__wrapper">
            <h2 className="h2_common">Баланс</h2>
            <div className="profile-balance">
              {balance.map((b) => (
                <div className="profile-balance__adress" key={b.id}>
                  <div className="profile-balance__title">
                    <h3>{b.location?.name}</h3>
                    <div className="balance">
                      {b.sum}
                      <span>₽</span>
                    </div>
                  </div>
                  <p>{b.location?.address}</p>
                </div>
              ))}
            </div>
            <a className="profile-balance__link link link_border" href="history-client.html">История записей и изменений баланса</a>
          </div>
        </div>
      </div>
    </div>
  );
}


ProfilePageClient.propTypes = {
  user: PropTypes.shape().isRequired,
  onEdit: PropTypes.func.isRequired,
  bookings: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  onRedirect: PropTypes.func.isRequired,
  balance: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  isEdit: PropTypes.bool.isRequired,
};

// ProfilePageClient.defaultProps = {
//   selectedLocation: null,
// };


export default ProfilePageClient;
