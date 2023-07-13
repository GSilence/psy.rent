import React from 'react';
import { RocketOutlined } from '@ant-design/icons';
import { routes } from '../../utils/routes';


const buttons = [
  {
    id: 'home',
    icon: <RocketOutlined />,
    path: routes.home,
    name: 'Главная',
  },
];

export default buttons;
