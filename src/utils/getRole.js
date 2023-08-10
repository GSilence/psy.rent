import Cookies from 'universal-cookie';


const cookies = new Cookies();
const getRole = (role) => {
  const rawRole = role || cookies.get('role');
  let result = { name: '', value: '' };
  switch (rawRole) {
    case '1d0258c2440a8d19e716292b231e3190':
      result = { name: 'Менеджер', value: 'manager' };
      break;
    case '62608e08adc29a8d6dbc9754e659f125':
      result = { name: 'Клиент', value: 'client' };
      break;
    case '21232f297a57a5a743894a0e4a801fc3':
      result = { name: 'Администратор', value: 'admin' };
      break;
    case 'd94a1402cc48a9a286b71734e2e5b573':
      result = { name: 'Терапевт', value: 'specialist' };
      break;
    default:
      result = { name: 'Клиент', value: 'client' };
  }
  return result;
};

export default getRole;
