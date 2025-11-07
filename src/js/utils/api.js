
const API_BASE = '/api';
const QUEUE_NAME = 'pos-offline-queue';

class API {
  constructor() {
    this.queue = [];
    this.initQueue();
  }

  async initQueue() {
    const db = await indexedDB.open('pos-db', 1);
    db.onupgradeneeded = () => db.result.createObjectStore('queue', { autoIncrement: true });
    this.watchOnline();
  }

  async request(method, endpoint, data = null) {
    const url = `${API_BASE}${endpoint}`;
    const config = {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: data ? JSON.stringify(data) : null
    };

    try {
      const res = await fetch(url, config);
      if (!res.ok) throw new Error('Network error');
      return await res.json();
    } catch (err) {
      return this.queueRequest({ method, endpoint, data });
    }
  }

  async queueRequest(payload) {
    this.queue.push(payload);
    this.saveQueue();
    return { offline: true, message: 'Saved locally' };
  }

  saveQueue() {
    localStorage.setItem(QUEUE_NAME, JSON.stringify(this.queue));
  }

  async syncQueue() {
    this.queue = JSON.parse(localStorage.getItem(QUEUE_NAME) || '[]');
    for (const req of this.queue) {
      try {
        await fetch(`${API_BASE}${req.endpoint}`, {
          method: req.method,
          headers: req.headers,
          body: req.data
        });
        this.queue = this.queue.filter(r => r !== req);
      } catch (err) { break; }
    }
    this.saveQueue();
  }

  watchOnline() {
    window.addEventListener('online', () => this.syncQueue());
  }

  get(endpoint) { return this.request('GET', endpoint); }
  post(endpoint, data) { return this.request('POST', endpoint, data); }
}

export default new API();