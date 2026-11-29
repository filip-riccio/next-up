// The login is kept in sessionStorage, so it lasts until the tab is closed.
// sessionStorage only exists in the browser, so only call these from client code.

export function saveToken(token) {
  sessionStorage.setItem("token", token);
}

export function getToken() {
  return sessionStorage.getItem("token");
}

export function saveUser(user) {
  sessionStorage.setItem("user", JSON.stringify(user));
}

export function getUser() {
  const user = sessionStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

export function clearSession() {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("user");
}
