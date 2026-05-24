import { apiFetch } from "./client";

export const getProducts = (page = 1, limit = 10) =>
  apiFetch(`/products?page=${page}&limit=${limit}`);

export const getProduct = (id) => apiFetch(`/products/${id}`);

export const createProduct = (body) =>
  apiFetch("/products", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const updateProduct = (id, body) =>
  apiFetch(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });

export const deleteProduct = (id) =>
  apiFetch(`/products/${id}`, {
    method: "DELETE",
  });
