import React, { useState } from 'react';
import moment from 'moment';
import 'antd/dist/reset.css';
import ru from 'moment/locale/ru';
import { ConfigProvider } from 'antd';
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
import SideBar from './components/Sidebar/Sidebar';
import LoginModule from './pages/Login/LoginModule';
import HomeModule from './pages/Home/HomeModule';


moment.updateLocale('ru', ru);
export default function App() {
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
        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Montserrat' }}>
          <div style={{ display: 'flex', flexDirection: 'row', backgroundColor: '#f8f8f8' }}>
            {!isMobile && <div className="side-bar__wrapper"><SideBar /></div>}
            <Switch>
              <Route key="login" path={routes.login} component={LoginModule} />
              <Redirect exact from={routes.any} to={routes.login} />
              <PrivateRoute path={routes.home}><HomeModule /></PrivateRoute>
            </Switch>
          </div>
        </div>
      </Router>
    </ConfigProvider>
  );
}


