

import { ROLES } from './roles.js';

export const ROUTES = {
  LOGIN: { path: '#login', component: '/public/auth/login.html', public: true },
  DASHBOARD: { path: '#dashboard', component: '/public/dashboard/index.html', roles: [ROLES.OWNER] },
  TRANSACTIONS: { path: '#transactions', component: '/public/transactions/index.html', roles: [ROLES.CASHIER, ROLES.MANAGER, ROLES.OWNER] },
  MANAGEMENT: { path: '#management', component: '/public/management/index.html', roles: [ROLES.MANAGER, ROLES.OWNER] },
  DEVELOPER: { path: '#developer', component: '/public/developer/index.html', roles: [ROLES.OWNER, ROLES.DEVELOPER] },
  CART: { path: '#cart', component: '/public/components/cart-drawer.html', public: true },
  RECEIPT: { path: '#receipt', component: '/public/components/receipt.html', public: true }
};

export const DEFAULT_ROUTE = ROUTES.DASHBOARD;
export const LOGIN_ROUTE = ROUTES.LOGIN;

export function getRoute(path) {
  return Object.values(ROUTES).find(r => r.path === path) || DEFAULT_ROUTE;
}

export function canAccessRoute(route, userRole) {
  if (route.public) return true;
  if (!userRole) return false;
  return route.roles.includes(userRole);
}