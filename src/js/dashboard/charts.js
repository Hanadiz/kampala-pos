import api from '../utils/api.js';

export async function loadDailySales() {
  const data = await api.get('/analytics/daily');
  const ctx = document.getElementById('salesChart')?.getContext('2d');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map(d => d.date),
      datasets: [{
        label: 'Sales (UGX)',
        data: data.map(d => d.total),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4
      }]
    },
    options: { responsive: true, scales: { y: { beginAtZero: true } } }
  });
}