import React from 'react';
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
// import PrivateRoute from './utils/privateRoute';
import { routes } from './utils/routes';
// import SideBar from './components/Sidebar/Sidebar';
// import LoginModule from './pages/Login/LoginModule';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import BookingModule from './pages/Booking/BookingModule';
import LocationModule from './pages/Location/LocationModule';
import LogsModule from './pages/Logs/LogsModule';
import PaymentModule from './pages/Payment/PaymentModule';
import ProfileModule from './pages/Profile/ProfileModule';
import SupportModule from './pages/Support/SupportModule';
import UsersModule from './pages/Users/UsersModule';


require('dayjs/locale/ru');


moment.updateLocale('ru', ru);
export default function App() {
  dayjs.locale('ru');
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
              <Route key="calendar" path={routes.calendar} component={BookingModule} />
              <Route key="location" path={routes.location} component={LocationModule} />
              <Route key="logs" path={routes.logs} component={LogsModule} />
              <Route key="payment" path={routes.payment} component={PaymentModule} />
              <Route key="profile" path={routes.profile} component={ProfileModule} />
              <Route key="support" path={routes.support} component={SupportModule} />
              <Route key="users" path={routes.users} component={UsersModule} />
            </Switch>
          </div>

        </div>
      </Router>
    </ConfigProvider>
  );
}


