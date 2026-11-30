import { clearCache } from "./apiCache";

// The login is kept in sessionStorage, so it lasts until the tab is closed.
// sessionStorage only exists in the browser, so only call these from client code.
//
// sessionStorage has no change event within the same tab, so saving the user
// and logging out fire our own "session-change" event. useSession listens
// for it, so anything showing the user updates straight away.

function announceChange() {
  window.dispatchEvent(new Event("session-change"));
}

// A new login starts with nothing cached from whoever was here before.
export function saveToken(token) {
  clearCache();
  sessionStorage.setItem("token", token);
}

export function getToken() {
  return sessionStorage.getItem("token");
}

export function saveUser(user) {
  sessionStorage.setItem("user", JSON.stringify(user));
  announceChange();
}

export function getUser() {
  const user = sessionStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

export function clearSession() {
  clearCache();
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("user");
  announceChange();
}
