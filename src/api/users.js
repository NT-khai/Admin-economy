import { apiFetch } from "./client";

export const getUsers = (page = 1, limit = 10, search = "") => {
  const params = new URLSearchParams({ page, limit });
  if (search) params.set("search", search);
  return apiFetch(`/admin/users?${params}`);
};

export const getUser = (id) => apiFetch(`/admin/users/${id}`);

export const createUser = (body) =>
  apiFetch("/admin/users", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const updateUser = (id, body) =>
  apiFetch(`/admin/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });

export const deleteUser = (id) =>
  apiFetch(`/admin/users/${id}`, {
    method: "DELETE",
  });
