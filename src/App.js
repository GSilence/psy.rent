import React from 'react';
import dayjs from 'dayjs';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect,
} from 'react-router-dom';
import PrivateRoute from './utils/privateRoute';
import { routes } from './utils/routes';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import BookingModule from './pages/Booking/BookingModule';
import LocationModule from './pages/Location/LocationModule';
import LogsModule from './pages/Logs/LogsModule';
import PaymentModule from './pages/Payment/PaymentModule';
import ProfileModule from './pages/Profile/ProfileModule';
import SupportModule from './pages/Support/SupportModule';
import UsersModule from './pages/Users/UsersModule';
import LoginModule from './pages/Login/LoginModule';
import PasswordModule from './pages/Password/PasswordModule';


require('dayjs/locale/ru');


export default function App() {
  dayjs.locale('ru');
  return (
    <Router>
      <div className="inside">
        <Header />
        <div className="inside-wrapper">
          <Sidebar />
          <Switch>
            <Route key="login" path={routes.login} component={LoginModule} />
            <PrivateRoute path={routes.profile}><ProfileModule /></PrivateRoute>
            <PrivateRoute key="calendar" path={routes.calendar} component={BookingModule} />
            <PrivateRoute key="location" path={routes.location} component={LocationModule} />
            <PrivateRoute key="logs" path={routes.logs} component={LogsModule} />
            <PrivateRoute key="payment" path={routes.payment} component={PaymentModule} />
            <PrivateRoute key="support" path={routes.support} component={SupportModule} />
            <PrivateRoute key="users" path={routes.users} component={UsersModule} />
            <Route path={routes.password} component={PasswordModule} />
            <Redirect exact from={routes.any} to={routes.login} />
          </Switch>
        </div>
      </div>
    </Router>
  );
}


