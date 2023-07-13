/* eslint-disable jsx-a11y/click-events-have-key-events */
import React from 'react';
import Cookies from 'universal-cookie';
import { Tooltip } from 'antd';
import { LogoutOutlined } from '@ant-design/icons';
import { withRouter } from 'react-router';
import PropTypes from 'prop-types';
import { get } from 'lodash';
import './Sidebar.css';
import buttons from './buttons';
import { routes } from '../../utils/routes';
import logout from '../../utils/logout';
// import logo from '../../assets/icons/logo1.png';


const cookies = new Cookies();
function Sidebar({ history }) {
  const pathname = get(history, 'location.pathname', '');
  const routesKeys = Object.keys(routes);
  const routesValues = [];
  routesKeys.forEach((k) => routesValues.push(routes[k]));
  const isVisible = ![routes.login].includes(`/${pathname.split('/')[1]}`) || !routesValues.includes(`/${pathname.split('/')[1]}`);

  const handleButtonClick = (route) => history.push(route);


  if (!isVisible || !cookies.get('token')) {
    return null;
  }

  return (
    <div className="sidebar-wrapper">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {/* <img
          src={logo}
          alt="logo"
          className="loginPage-logo"
          style={{
            width: '100%', marginLeft: '20px', zIndex: 1, padding: '10px 0px 20px 0px', height: '90px',
          }}
        /> */}
        {buttons.map((button) => {
          const isActive = pathname === button.path;
          return (
            <Tooltip title={button.name} key={button.id}>
              <div
                className="sidebar-button-wrapper"
                style={{
                  cursor: isActive ? 'initial' : 'pointer',
                  borderLeft: isActive ? '4px solid #322c92' : 'none',
                }}
                onClick={() => handleButtonClick(button.path)}
              >
                <div className="sidebar-button-circle-wrapper">
                  <div
                    className="sidebar-button-circle"
                    style={{
                      color: isActive ? '#fff' : '#afabb9',
                      backgroundColor: isActive ? '#322c92' : '#f8f8f8',
                    }}
                  >
                    <img
                      src={button.icon}
                      alt="logo"
                      style={{
                        height: '28px',
                        color: isActive ? '#fff' : '',
                      }}
                    />
                  </div>
                </div>
              </div>
            </Tooltip>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          className="sidebar-button-wrapper"
          style={{ cursor: 'pointer', borderLeft: 'none', marginTop: 0 }}
          onClick={() => logout(history)}
        >
          <div className="sidebar-button-circle-wrapper">
            <div
              className="sidebar-button-circle"
              style={{ color: '#afabb9', backgroundColor: '#f8f8f8' }}
            >
              <LogoutOutlined style={{ fontSize: '28px' }} />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

Sidebar.propTypes = {
  history: PropTypes.shape().isRequired,
};

export default withRouter(Sidebar);
