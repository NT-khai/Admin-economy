import { apiFetch } from "./client";

export const adminLogin = (email, password) =>
  apiFetch("/auth/admin/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const logout = () =>
  apiFetch("/auth/logout", {
    method: "POST",
  });

export const getProfile = () => apiFetch("/auth/profile");

export const isAdminSession = () =>
  localStorage.getItem("adminLoggedIn") === "true";

export const saveAdminSession = (user) => {
  localStorage.setItem("adminLoggedIn", "true");
  localStorage.setItem("adminUser", JSON.stringify(user));
};

export const clearAdminSession = () => {
  localStorage.removeItem("adminLoggedIn");
  localStorage.removeItem("adminUser");
};

export const getStoredAdmin = () => {
  try {
    return JSON.parse(localStorage.getItem("adminUser") || "null");
  } catch {
    return null;
  }
};
