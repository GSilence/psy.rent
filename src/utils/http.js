import { createBrowserHistory as createHistory } from 'history';
import { get, orderBy } from 'lodash';
import dayjs from 'dayjs';
import Cookies from 'universal-cookie';
import api from './directualAPI/api';


const cookies = new Cookies();
function handleError(error) {
  if (get(error, 'response.status', null) === 403) {
    return createHistory({ forceRefresh: true }).push('/login');
  }
  throw new Error(error);
}


function parseFile(file) {
  return {
    id: get(file, 'id', null),
    urlLink: get(file, 'urlLink', null),
    originalFileName: get(file, 'originalFileName', ''),
    extension: get(file, 'extension', null),
    size: get(file, 'size', null),
  };
}

function parseRoomCost(object) {
  if (!get(object, 'id')) {
    return null;
  }
  return {
    id: get(object, 'id'),
    cost: get(object, 'cost'),
    time: get(object, 'time'),
    weekDay: get(object, 'weekDay'),
    isAuditoriumRoom: get(object, 'isAuditoriumRoom', false),
  };
}

function parseRoom(object) {
  if (!get(object, 'id')) {
    return null;
  }
  return {
    id: get(object, 'id'),
    name: get(object, 'name'),
    type: get(object, 'type', 'room'),
    locationName: get(object, 'location_id.name', ''),
    people: get(object, 'people'),
    area: get(object, 'area'),
    description: get(object, 'description'),
    orderIndex: get(object, 'orderIndex', 0),
    status: get(object, 'status'),
    roomCosts: get(object, 'roomCost_ids', []).map((c) => parseRoomCost(c)),
    photos: get(object, 'photo_ids', []).map((p) => parseFile(p)),
    linkedRoomId: get(object, 'linkedRoom_id'),
    isMain: get(object, 'isMain', false),
  };
}

function parseLocation(object) {
  if (!get(object, 'id')) {
    return null;
  }
  return {
    id: get(object, 'id'),
    name: get(object, 'name'),
    address: get(object, 'address'),
    timeTo: get(object, 'timeTo', '00:00'),
    timeFrom: get(object, 'timeFrom', '00:00'),
    rooms: get(object, 'room_ids', []).map((r) => parseRoom(r)),
    logo: parseFile(get(object, 'logo_id')),
    email: get(object, 'email'),
    phone: get(object, 'phone'),
    description: get(object, 'description'),
    orderIndex: get(object, 'orderIndex', 0),
    status: get(object, 'status'),
  };
}


function parseBalance(object) {
  if (!get(object, 'id')) {
    return null;
  }
  return {
    id: get(object, 'id'),
    sum: get(object, 'sum', 0),
    discountPercent: get(object, 'discountPercent', 0),
    discountFixed: get(object, 'discountFixed', 0),
    location: parseLocation(get(object, 'location_id', {})),
    minSum: get(object, 'minSum', 0),
  };
}

function parseUser(user) {
  if (!get(user, 'id')) {
    return null;
  }
  const balances = orderBy(get(user, 'balance_ids', []).map((b) => parseBalance(b)), 'location.id');

  return {
    id: get(user, 'id', null),
    fullName: `${get(user, 'lastName', '')} ${get(user, 'firstName', '')} ${get(user, 'middleName', '')}`,
    shortName: `${get(user, 'lastName', '')} ${Array.from(get(user, 'firstName', ''))[0]}.`,
    logo: parseFile(get(user, 'logo_id')),
    role: get(user, 'role[0]', ''),
    firstName: get(user, 'firstName', ''),
    lastName: get(user, 'lastName', ''),
    middleName: get(user, 'middleName'),
    email: get(user, 'email'),
    phone: get(user, 'phone'),
    comment: get(user, 'comment'),
    lastActivityDate: get(user, 'lastActivityDate', null) ? dayjs(get(user, 'lastActivityDate')) : null,
    isActive: get(user, 'isActive', false),
    isBlocked: get(user, 'isBlocked', false),
    balances,
    totalBalance: (balances.map((b) => parseFloat(b.sum)).reduce((a, c) => a + c, 0)).toFixed(0),
    passwordView: get(user, 'passwordView'),
    isInfoViewed: get(user, 'isInfoViewed', false),
  };
}


//------------------------------------------------------------------------------------------------------------------------------

export function getUser() {
  return api
    .structure('WebUser')
    .getData('getUser')
    .then((resp) => parseUser(get(resp, 'payload[0]', {})))
    .catch(handleError);
}

export function uploadFile(file, headers) {
  return api
    .structure('inputFile')
    .sendData('uploadFile', file, headers)
    .then((resp) => parseFile(get(resp, 'result[0].file', {})))
    .catch(handleError);
}

// Авторизация--------------------------------------------------------------


export function auth(values) {
  return api
    .structure('auth')
    .sendData('auth', values)
    .then((resp) => ({
      code: get(resp, 'result[0].rsp_code', null),
      token: get(resp, 'result[0].token', null),
      userId: get(resp, 'result[0].user_id.id', null),
      role: get(resp, 'result[0].user_id.role[0]', null),
      isInfoViewed: get(resp, 'result[0].user_id.isInfoViewed', false),
    }))
    .catch(handleError);
}

export function setPassword(values) {
  return api
    .structure('passwordSetup')
    .sendData('setPassword', values)
    .then((resp) => ({
      code: get(resp, 'result[0].rsp_code', null),
    }))
    .catch(handleError);
}

export function activate(values) {
  return api
    .structure('passwordSetup')
    .sendData('activate', values)
    .then((resp) => ({
      code: get(resp, 'result[0].rsp_code', null),
    }))
    .catch(handleError);
}

export function requestRecoverPassword(values) {
  return api
    .structure('passwordSetup')
    .sendData('requestRecoverPassword', values)
    .then((resp) => ({
      id: get(resp, 'result[0].id', null),
    }))
    .catch(handleError);
}

export function register(values) {
  return api
    .structure('register')
    .sendData('register', values)
    .then((resp) => ({
      code: get(resp, 'result[0].rsp_code', null),
    }))
    .catch(handleError);
}

export function logout(values) {
  return api
    .structure('logout')
    .sendData('logout', values)
    .then((resp) => ({
      id: get(resp, 'result[0].id', null),
    }))
    .catch(handleError);
}

// ----------------------------------------------------------------------------

function parseBooking(object) {
  if (!get(object, 'id')) {
    return null;
  }
  return {
    id: get(object, 'id'),
    room: parseRoom(get(object, 'room_id')),
    user: parseUser(get(object, 'user_id')),
    type: get(object, 'type'),
    time: get(object, 'time'),
    comment: get(object, 'comment'),
    cost: get(object, 'cost'),
    costOriginal: get(object, 'costOriginal'),
    isError: get(object, 'isError', false),
    dateEnd: get(object, 'dateEnd', null) ? dayjs(get(object, 'dateEnd')) : null,
    dateString: get(object, 'dateString'),
    date: get(object, 'date', null) ? dayjs(get(object, 'date')) : null,
    parentBooking: get(object, 'parentBooking_id', null),
    isReserve: get(object, 'isReserve', false),
    isWasRegular: get(object, 'isWasRegular', false),
    clientComment: get(object, 'clientComment'),
  };
}

export function getBookings(searchData) {
  return api
    .structure('booking')
    .getData('getBookings', { ...searchData, pageSize: 30 })
    .then((resp) => {
      const tableSize = get(resp, 'pageInfo.tableSize', 0);
      if (tableSize > 30) {
        return api
          .structure('booking')
          .getData('getBookings', { ...searchData, pageSize: tableSize })
          .then((rsp) => ({
            tableSize: get(rsp, 'pageInfo.tableSize', 0),
            data: get(rsp, 'payload', []).map((o) => parseBooking(o)),
          }))
          .catch(handleError);
      }
      return {
        tableSize: get(resp, 'pageInfo.tableSize', 0),
        data: get(resp, 'payload', []).map((o) => parseBooking(o)),
      };
    })
    .catch(handleError);
}

export function getBookingsBusy(searchData) {
  return api
    .structure('booking')
    .getData('getBookingsBusy', { ...searchData, pageSize: 30 })
    .then((resp) => {
      const tableSize = get(resp, 'pageInfo.tableSize', 0);
      if (tableSize > 30) {
        return api
          .structure('booking')
          .getData('getBookingsBusy', { ...searchData, pageSize: tableSize })
          .then((rsp) => ({
            tableSize: get(rsp, 'pageInfo.tableSize', 0),
            data: get(rsp, 'payload', []).map((o) => parseBooking(o)),
          }))
          .catch(handleError);
      }
      return {
        tableSize: get(resp, 'pageInfo.tableSize', 0),
        data: get(resp, 'payload', []).map((o) => parseBooking(o)),
      };
    })
    .catch(handleError);
}

export function getBookingsUser(searchData) {
  return api
    .structure('booking')
    .getData('getBookingsUser', { ...searchData, pageSize: 30 })
    .then((resp) => {
      const tableSize = get(resp, 'pageInfo.tableSize', 0);
      if (tableSize > 30) {
        return api
          .structure('booking')
          .getData('getBookingsUser', { ...searchData, pageSize: tableSize })
          .then((rsp) => ({
            tableSize: get(rsp, 'pageInfo.tableSize', 0),
            data: get(rsp, 'payload', []).map((o) => parseBooking(o)),
          }))
          .catch(handleError);
      }
      return {
        tableSize: get(resp, 'pageInfo.tableSize', 0),
        data: get(resp, 'payload', []).map((o) => parseBooking(o)),
      };
    })
    .catch(handleError);
}

export function getLocations(searchData) {
  return api
    .structure('location')
    .getData('getLocations', searchData)
    .then((resp) => ({
      tableSize: get(resp, 'pageInfo.tableSize', 0),
      data: get(resp, 'payload', []).map((o) => parseLocation(o)),
    }))
    .catch(handleError);
}

export function newBooking(values) {
  return api
    .structure('booking')
    .sendData('newBooking', values)
    .then((resp) => get(resp, 'result', []).map((r) => parseBooking(r)))
    .catch(handleError);
}

export function deleteBooking(values) {
  return api
    .structure('booking')
    .sendData('deleteBooking', values)
    .then((resp) => get(resp, 'result', []).map((r) => parseBooking(r)))
    .catch(handleError);
}

export function getUsers(searchData) {
  return api
    .structure('WebUser')
    .getData('getUsers', searchData)
    .then((resp) => ({
      tableSize: get(resp, 'pageInfo.tableSize', 0),
      data: get(resp, 'payload', []).map((o) => parseUser(o)),
    }))
    .catch(handleError);
}

export function getWeeklyBookings(searchData) {
  return api
    .structure('booking')
    .getData('getWeeklyBookings', searchData)
    .then((resp) => ({
      tableSize: get(resp, 'pageInfo.tableSize', 0),
      data: get(resp, 'payload', []).map((o) => parseBooking(o)),
    }))
    .catch(handleError);
}

export function getUserBalance(searchData) {
  return api
    .structure('balance')
    .getData('getUserBalance', searchData)
    .then((resp) => ({
      tableSize: get(resp, 'pageInfo.tableSize', 0),
      data: get(resp, 'payload', []).map((o) => parseBalance(o)),
    }))
    .catch(handleError);
}

export function getFutureUserBookings(searchData) {
  return api
    .structure('booking')
    .getData('getFutureUserBookings', searchData)
    .then((resp) => ({
      tableSize: get(resp, 'pageInfo.tableSize', 0),
      data: get(resp, 'payload', []).map((o) => parseBooking(o)),
    }))
    .catch(handleError);
}

export function editUser(values) {
  return api
    .structure('WebUser')
    .sendData('editUser', values)
    .then((resp) => parseUser(get(resp, 'result[0]', {})))
    .catch(handleError);
}

function parseActivity(object) {
  if (!get(object, 'id')) {
    return null;
  }
  const activityDate = dayjs(`${object.dateString.split('.')[1]}.${object.dateString.split('.')[0]}.${object.dateString.split('.')[2]} ${object.time}`).add(3, 'h');

  return {
    id: get(object, 'id'),
    type: get(object, 'type'),
    time: activityDate ? activityDate.format('HH:mm:ss') : get(object, 'time'),
    dateString: activityDate ? activityDate.format('DD.MM.YYYY') : get(object, 'dateString'),
    date: get(object, 'date'),
    userName: get(object, 'userName'),
    comment: get(object, 'comment'),
    roomName: get(object, 'roomName'),
    locationAddress: get(object, 'locationAddress'),
    locationName: get(object, 'locationName'),
    sum: get(object, 'sum'),
    userEmail: get(object, 'userEmail'),
    userPhone: get(object, 'userPhone'),
    bookingDateString: get(object, 'bookingDateString'),
    bookingTime: get(object, 'bookingTime'),
    newBookingDateString: get(object, 'newBookingDateString'),
    newBookingTime: get(object, 'newBookingTime'),
    author: parseUser(get(object, 'author_id', {})),
    user: parseUser(get(object, 'user_id', {})),
    balanceBefore: get(object, 'balanceBefore'),
    balanceAfter: get(object, 'balanceAfter'),
    booking: {
      id: get(object, 'booking_id.id'),
      dateString: get(object, 'booking_id.dateString'),
      time: get(object, 'booking_id.time'),
      roomName: get(object, 'booking_id.room_id.name'),
      locationName: get(object, 'booking_id.room_id.location_id.name'),
    },
  };
}

export function getUserActivity(searchData) {
  return api
    .structure('activity')
    .getData('getUserActivity', searchData)
    .then((resp) => ({
      tableSize: get(resp, 'pageInfo.tableSize', 0),
      data: get(resp, 'payload', []).map((o) => parseActivity(o)),
    }))
    .catch(handleError);
}

export function getUserActivityAdmin(searchData) {
  return api
    .structure('activity')
    .getData('getUserActivityAdmin', searchData)
    .then((resp) => ({
      tableSize: get(resp, 'pageInfo.tableSize', 0),
      data: get(resp, 'payload', []).map((o) => parseActivity(o)),
    }))
    .catch(handleError);
}

export function editLocation(values) {
  return api
    .structure('location')
    .sendData('editLocation', { ...values, token: cookies.get('token') })
    .then((resp) => parseLocation(get(resp, 'result[0]', {})))
    .catch(handleError);
}

export function editRoom(values) {
  return api
    .structure('room')
    .sendData('editRoom', { ...values, token: cookies.get('token') })
    .then((resp) => parseRoom(get(resp, 'result[0]', {})))
    .catch(handleError);
}

export function editRoomCost(values) {
  return api
    .structure('roomCost')
    .sendData('editRoomCost', values.map((v) => ({ ...v, token: cookies.get('token') })))
    .then((resp) => get(resp, 'result', []).map((r) => parseRoomCost(r)))
    .catch(handleError);
}

function parseBookingInput(object) {
  if (!get(object, 'id')) {
    return null;
  }
  return {
    id: get(object, 'id'),
    type: get(object, 'type'),
    existingBookingId: get(object, 'existingBooking_id', null),
    editBooking_id: get(object, 'editBooking_id', null),
    newBooking_id: get(object, 'newBooking_id', null),
    dateString: get(object, 'dateString', null),
    existingLinkedBookingId: get(object, 'existingLinkedBooking_id.id', null),
    existingLinkedBookingType: get(object, 'existingLinkedBooking_id.type', null),
    errorText: get(object, 'errorText'),
    isDone: get(object, 'isDone', null),
  };
}

export function bookingInput(values) {
  return api
    .structure('bookingInput')
    .sendData('bookingInput', values)
    .then((resp) => get(resp, 'result', []).map((r) => parseBookingInput(r)))
    .catch(handleError);
}

export function getAllUsers(searchData) {
  return api
    .structure('WebUser')
    .getData('getAllUsers', searchData)
    .then((resp) => ({
      tableSize: get(resp, 'pageInfo.tableSize', 0),
      data: get(resp, 'payload', []).map((o) => parseUser(o)),
    }))
    .catch(handleError);
}

export function editBalance(values) {
  return api
    .structure('balance')
    .sendData('editBalance', values)
    .catch(handleError);
}

export function editBalanceChange(values) {
  return api
    .structure('balanceChange')
    .sendData('editBalanceChange', values)
    .catch(handleError);
}

export function getBookingInputStatus(searchData) {
  return api
    .structure('bookingInput')
    .getData('getBookingInputStatus', searchData)
    .then((resp) => parseBookingInput(get(resp, 'payload[0]', {})))
    .catch(handleError);
}
