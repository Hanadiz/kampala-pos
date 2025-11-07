// src/js/auth/index.js
import { hashPassword, verifyPassword } from './crypto.js';
import api from '../utils/api.js';
import router from '../utils/router.js';

export async function login(email, password) {
  const { users } = await import('../../data/users.json', { assert: { type: 'json' } });
  const user = users.find(u => u.email === email);

  if (!user || !(await verifyPassword(password, user.password_hash))) {
    throw new Error('Invalid credentials');
  }

  localStorage.setItem('token', btoa(JSON.stringify(user)));
  localStorage.setItem('user', JSON.stringify(user));
  router.navigate('#dashboard');
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  router.navigate('#login');
}

export function getCurrentUser() {
  return JSON.parse(localStorage.getItem('user') || 'null');
}

export function requireRole(roles) {
  const user = getCurrentUser();
  if (!user || !roles.includes(user.role)) {
    router.navigate('#login');
  }
  return user;
}