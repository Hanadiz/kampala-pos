

import api from '../utils/api.js';

export async function updateStock(id, stock) {
  return await api.post('/inventory/update', { id, stock });
}