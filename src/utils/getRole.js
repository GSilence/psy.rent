import Cookies from 'universal-cookie';
import roles from './roleOptions';


const cookies = new Cookies();
const getRole = (role) => {
  const rawRole = role || cookies.get('role');
  return roles.find((r) => r.id === rawRole);
};

export default getRole;
