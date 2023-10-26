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
import ActivationModule from './pages/Activation/ActivationModule';
import PasswordModule from './pages/Password/PasswordModule';
import RulesModule from './pages/Rules/RulesModule';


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
            <PrivateRoute path={routes.calendar}><BookingModule /></PrivateRoute>
            <PrivateRoute path={routes.location}><LocationModule /></PrivateRoute>
            <PrivateRoute path={routes.logs}><LogsModule /></PrivateRoute>
            <PrivateRoute path={routes.payment}><PaymentModule /></PrivateRoute>
            <PrivateRoute path={routes.support}><SupportModule /></PrivateRoute>
            <PrivateRoute path={routes.rules}><RulesModule /></PrivateRoute>
            <PrivateRoute path={routes.users}><UsersModule /></PrivateRoute>
            <Route path={routes.activation} component={ActivationModule} />
            <Route path={routes.password} component={PasswordModule} />
            <Redirect exact from={routes.any} to={routes.login} />
          </Switch>
        </div>
      </div>
    </Router>
  );
}


