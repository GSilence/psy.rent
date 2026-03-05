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
    </>
  );
}


ProfileModule.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(ProfileModule);
