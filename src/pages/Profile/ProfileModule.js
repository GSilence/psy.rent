import React, { useState, useEffect } from 'react';
import { withRouter } from 'react-router';
import PropTypes from 'prop-types';
import ProfilePageClient from './ProfilePageClient';
import { getUserBalance, getFutureUserBookings, getUser } from '../../utils/http';


function ProfileModule({ history }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState({});
  const [bookings, setBookings] = useState([]);
  const [balance, setBalance] = useState([]);

  useEffect(() => {
    Promise.all([getUser(), getFutureUserBookings(), getUserBalance()])
      .then((res) => {
        setUser(res[0]);
        setBookings(res[1].data);
        setBalance(res[2].data);
        setIsLoading(false);
      });
  }, []);

  const onEdit = () => {

  };

  const onSave = () => {

  };

  const onCancel = () => {

  };

  const onRedirect = (route) => history.push(route);

  return (
    <>
      <ProfilePageClient
        user={user}
        onEdit={onEdit}
        onSave={onSave}
        onCancel={onCancel}
        bookings={bookings}
        balance={balance}
        onRedirect={onRedirect}
      />
    </>
  );
}


ProfileModule.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(ProfileModule);
