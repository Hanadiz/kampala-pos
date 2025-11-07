

import api from '../utils/api.js';

export async function getDailySales() {
  return await api.get('/analytics/daily');
}