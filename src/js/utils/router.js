

class Router {
  constructor() {
    this.routes = {};
    window.addEventListener('hashchange', () => this.navigate());
  }

  add(path, callback) {
    this.routes[path] = callback;
  }

  navigate(hash = window.location.hash) {
    const route = this.routes[hash] || this.routes['#dashboard'];
    if (route) route();
  }

  init() {
    this.navigate();
  }
}

export default new Router();