import React, { useState, useEffect } from 'react';
import { withRouter } from 'react-router';
import PropTypes from 'prop-types';
import ProfilePageClient from './ProfilePageClient';


function ProfileModule({ history }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState({});
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setIsLoading(false);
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
        onRedirect={onRedirect}
      />
    </>
  );
}


ProfileModule.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(ProfileModule);
