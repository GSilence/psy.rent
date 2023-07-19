import React, { useState } from 'react';
import moment from 'moment';
import 'antd/dist/reset.css';
import ru from 'moment/locale/ru';
import { ConfigProvider } from 'antd';
import dayjs from 'dayjs';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
} from 'react-router-dom';
import ru_RU from 'antd/es/locale/ru_RU';
import { config } from './utils/config';
import PrivateRoute from './utils/privateRoute';
import { routes } from './utils/routes';
// import SideBar from './components/Sidebar/Sidebar';
// import LoginModule from './pages/Login/LoginModule';
import Header from './components/Header/Header';
import BookingModule from './pages/Booking/BookingModule';
import Sidebar from './components/Sidebar/Sidebar';


require('dayjs/locale/ru');


moment.updateLocale('ru', ru);
export default function App() {
  dayjs.locale('ru');
  const [isMobile] = useState(window.innerWidth <= config.mobileWidth);
  return (
    <ConfigProvider
      locale={ru_RU}
      theme={{
        token: {
          fontFamily: 'Montserrat',
        },
      }}
    >
      <Router>
        <div className="inside">
          <Header />
          <div className="inside-wrapper">
            <Sidebar />
            <Switch>
              {/* <Route key="login" path={routes.login} component={LoginModule} /> */}
              {/* <Redirect exact from={routes.any} to={routes.login} /> */}
              {/* <PrivateRoute path={routes.home}><HomeModule /></PrivateRoute> */}
              <Redirect exact from={routes.any} to={routes.booking} />
              <Route key="login" path={routes.booking} component={BookingModule} />
            </Switch>
          </div>

        </div>
      </Router>
    </ConfigProvider>
  );
}


