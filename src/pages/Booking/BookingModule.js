import React from 'react';
import BookingClientModule from '../BookingClient/BookingClientModule';
import BookingManagerModule from '../BookingManager/BookingManagerModule';
import getRole from '../../utils/getRole';


function BookingModule() {
  if (getRole()?.value === 'client') {
    return (<BookingClientModule />);
  }
  return (<BookingManagerModule />);
}


export default BookingModule;
