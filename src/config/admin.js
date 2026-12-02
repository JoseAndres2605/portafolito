// Cambiá esta contraseña cuando quieras
export const ADMIN_PASSWORD = "joseandres1908";
export const SESSION_KEY = "admin_session";

export function isAdminLoggedIn() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

export function loginAdmin(password) {
  if (password === ADMIN_PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, "true");
    return true;
  }
  return false;
}

export function logoutAdmin() {
  sessionStorage.removeItem(SESSION_KEY);
}
