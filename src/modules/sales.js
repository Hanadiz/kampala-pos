

import { printReceipt } from '../components/printer.js';
import api from '../utils/api.js';

export async function checkout(items, method = 'mpesa') {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const result = await api.post('/sales/checkout', { items, method, total });
  if (result.success) {
    printReceipt(items, total);
    localStorage.removeItem('cart');
  }
  return result;
}