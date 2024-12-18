/* eslint-disable react/button-has-type */
/* eslint-disable react/no-unescaped-entities */
import React, { useState, useEffect } from 'react';
import { withRouter } from 'react-router';
import Cookies from 'universal-cookie';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import { get, orderBy } from 'lodash';
import ProfilePageClient from './ProfilePageClient';
import ProfilePageManager from './ProfilePageManager';
import getRole from '../../utils/getRole';
import Loader from '../../components/Loader/Loader';
import {
  getUserBalance, getFutureUserBookings, getUser, editUser, getUserActivity, uploadFile,
} from '../../utils/http';
// import Rules from '../../components/Rules/Rules';


const cookies = new Cookies();
function ProfileModule({ history }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState({});
  const [bookings, setBookings] = useState([]);
  const [balance, setBalance] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [activities, setActivities] = useState([]);
  const [isInfoViewed, setIsInfoViewed] = useState(cookies.get('isInfoViewed') === 'true');

  useEffect(() => {
    const isLogin = get(history, 'location.state.isLogin', false);
    if (isLogin) {
      window.history.replaceState({}, null);
      window.location.reload();
    } else {
      if (getRole().value === 'client' || getRole().value === 'trainer') {
        Promise.all([getUser(), getFutureUserBookings(), getUserBalance()])
          .then((res) => {
            const futureBookings = res[1]?.data || [];
            setUser(res[0] || {});
            setBookings(futureBookings.filter((b) => dayjs(`${b.date.format('YYYY-MM-DD')}T${b.time}`).isAfter(dayjs())));
            setBalance(orderBy(res[2]?.data.filter((l) => l.location.status === 'active').map((l) => ({ ...l.location, ...l })), 'orderIndex') || []);
            setIsLoading(false);
          });
      }
      if (getRole().value === 'manager' || getRole().value === 'admin') {
        Promise.all([getUser(), getUserActivity()])
          .then((res) => {
            setUser(res[0] || {});
            setActivities(res[1]?.data || []);
            setIsLoading(false);
          });
      }
    }
  }, []);

  const onEdit = async () => {
    if (isEdit) {
      const fullName = document.getElementById('profile-fullName')?.value || null;
      const email = document.getElementById('profile-email')?.value || null;
      const phone = document.getElementById('profile-phone')?.value || null;
      const firstName = fullName.split(' ')[1];
      const lastName = fullName.split(' ')[0];
      const middleName = fullName.split(' ')[2];
      const logoFile = document.getElementById('profile-logo')?.files[0];
      const { logo } = user;
      if (logoFile) {
        const form = new FormData();
        const headers = {
          'Content-Type': 'multipart/form-data',
        };
        form.append('file', logoFile);
        const logoUpload = await uploadFile(form, headers);
        logo.id = logoUpload.id;
        logo.urlLink = logoUpload.urlLink;
      }
      editUser({
        id: user.id,
        email,
        phone,
        firstName,
        lastName,
        middleName,
        logo_id: logo.id,
      }).then((updatedUser) => {
        setUser(updatedUser);
        setIsEdit(false);
      });
    } else { setIsEdit(true); }
  };

  const onRedirect = (route) => history.push(route);

  const onCloseModal = () => {
    editUser({ id: user.id, isInfoViewed: true })
      .then(() => {
        setIsInfoViewed(true);
        cookies.set('isInfoViewed', 'true', { maxAge: 60 * 60 * 24 * 30 });
      });
  };

  return (
    <>
      {(getRole().value === 'client' || getRole().value === 'trainer') && (
      <ProfilePageClient
        user={user}
        onEdit={onEdit}
        bookings={bookings}
        balance={balance}
        onRedirect={onRedirect}
        isEdit={isEdit}
      />
      )}
      {(getRole().value === 'manager' || getRole().value === 'admin') && (
      <ProfilePageManager
        user={user}
        onEdit={onEdit}
        isEdit={isEdit}
        activities={activities}
      />
      )}
      {isLoading && <Loader />}
      {!isInfoViewed && (
      <>
        <div className="shadow active" />
        <div className="modal-order modal-common show-block" style={{ padding: '20px', overflow: 'scroll' }}>
          <p style={{ fontWeight: 'bold' }}>Уважаемые коллеги, уведомляем вас об изменении стоимости аренды залов ДЛЯ ГРУППОВОЙ РАБОТЫ в 2025 году!</p>
          <p>С 1 февраля 2025 года будут действовать следующие цены:</p>
          <ul>
            <li>Залы для групповой работы площадью от 24 кВ метров (№ 3, 9, 17) - 950 руб/час</li>
            <li>Залы для групповой работы площадью от 40 кВ метров (№ 5, 7, 11, 15) - 1100 руб/час</li>
            <li>Зал для мероприятий 58 кВ метров (№ 18) - 1400 руб/час</li>
            <li>Зал для мероприятий 98 кВ метров (№ 18 + № 19) - 2400 руб/час</li>
          </ul>
          <br />
          <p>Стоимость аренды кабинетов и всех вышеуказанных залов для индивидуальной работы до 3х человек останется прежней</p>
          {/* <Rules style={{ padding: 0 }} /> */}
          <button className="action-close btn btn_no btn_rounded" onClick={onCloseModal}>Ознакомлен(а)</button>
        </div>
      </>
      )}
    </>
  );
}


ProfileModule.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(ProfileModule);
