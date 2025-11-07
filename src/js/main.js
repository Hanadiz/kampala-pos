

import router from './utils/router.js';
import { login, logout, requireRole } from './auth/index.js';
import { loadDailySales } from './dashboard/charts.js';
import api from './utils/api.js';

document.addEventListener('alpine:init', () => {
  Alpine.store('app', {
    user: null,
    online: navigator.onLine,
    cartCount: 0
  });
});

router.add('#login', () => {
  document.getElementById('main-content').innerHTML = '<div hx-get="/public/auth/login.html" hx-trigger="load"></div>';
});

router.add('#dashboard', () => {
  requireRole(['owner']);
  document.getElementById('main-content').innerHTML = '<div hx-get="/public/dashboard/index.html" hx-trigger="load"></div>';
  loadDailySales();
});

// Initialize
router.init();