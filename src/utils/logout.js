import Cookies from 'universal-cookie';
// import { notification } from 'antd';
import { routes } from './routes';
// import { logoutHttp } from './http';


const cookies = new Cookies();
const logout = (history) => {
  cookies.remove('token');
  history.push(routes.login);
  // logoutHttp()
  //   .then((result) => {
  //     if (result.status === 200) {
  //       cookies.remove('token');
  //       history.push(routes.login);
  //     } else {
  //       notification.error({ message: 'Что-то пошло не так' });
  //     }
  //   });
};

export default logout;
