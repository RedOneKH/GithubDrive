// assets
import { IconKey } from '@tabler/icons-react';

// constant
const icons = {
  IconKey
};

// ==============================|| AUTH MENU ITEMS ||============================== //

const auth = {
  id: 'authentication',
  title: 'Authentication',
  caption: 'Authentication Caption',
  type: 'group',
  children: [
    {
      id: 'login',
      title: 'Login',
      type: 'item',
      url: '/login',
      icon: icons.IconKey,
      target: true
    },
    {
      id: 'register',
      title: 'Register',
      type: 'item',
      url: '/register',
      icon: icons.IconKey,
      target: true
    }
  ]
};

export default auth;
