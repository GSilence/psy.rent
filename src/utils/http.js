import { createBrowserHistory as createHistory } from 'history';
import { get } from 'lodash';
import api from './directualAPI/api';


function handleError(error) {
  if (get(error, 'response.status', null) === 403) {
    return createHistory({ forceRefresh: true }).push('/login');
  }
  throw new Error(error);
}


function parseUser(user) {
  return {
    id: get(user, 'id', null),
    fullName: `${get(user, 'lastName', '')} ${get(user, 'firstName', '')}`,
    logoURL: get(user, 'logo_id.urlLink', null),
    role: get(user, 'role', ''),
    firstName: get(user, 'firstName', ''),
    lastName: get(user, 'lastName', ''),
  };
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

//------------------------------------------------------------------------------------------------------------------------------

export function getUser(userID, sessionID) {
  return api
    .structure('WebUser')
    .getData('getUser', {
      userID,
      sessionID,
    })
    .then((resp) => parseUser(get(resp, 'payload[0]', {})))
    .catch(handleError);
}

// Авторизация--------------------------------------------------------------
function parseUserLogin(user) {
  return {
    id: get(user, 'id', null),
  };
}

export function uploadFile(file, headers) {
  return api
    .structure('inputFiles')
    .sendData('uploadFile', file, headers)
    .then((resp) => parseFile(get(resp, 'result[0].file', {})))
    .catch(handleError);
}

export function getUserAfterLogin(userID, sessionID) {
  return api
    .structure('WebUser')
    .getData('getUser', {
      userID,
      sessionID,
    })
    .then((resp) => parseUserLogin(get(resp, 'payload[0]', {})))
    .catch(handleError);
}

export function login(username, password) {
  return api
    .structure('')
    .auth(username, password)
    .then((resp) => resp)
    .catch(handleError);
}
// ----------------------------------------------------------------------------
