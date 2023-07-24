import Cookies from 'universal-cookie';


const cookies = new Cookies();
const getRole = () => {
  const rawRole = cookies.get('role');
  let result = '';
  switch (rawRole) {
    case '1d0258c2440a8d19e716292b231e3190':
      result = 'manager';
      break;
    case '62608e08adc29a8d6dbc9754e659f125':
      result = 'client';
      break;
    default:
      result = 'client';
  }
  return result;
};

export default getRole;
