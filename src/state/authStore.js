class AuthStore {
  constructor() {
    this._user = null;
    this._listeners = new Set();
    this.getSnapshot = () => this._user;
  }

  get user() {
    return this._user;
  }

  get isAuthenticated() {
    return this._user !== null;
  }

  get role() {
    return this._user?.role ?? null;
  }

  setUser(user) {
    this._user = user;
    this._notify();
  }

  clear() {
    this._user = null;
    this._notify();
  }

  subscribe(listener) {
    this._listeners.add(listener);
    return () => {
      this._listeners.delete(listener);
    };
  }

  _notify() {
    this._listeners.forEach((l) => l());
  }
}

export const authStore = new AuthStore();
