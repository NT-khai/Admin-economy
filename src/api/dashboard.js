import { apiFetch } from "./client";

export const getDashboardStats = () => apiFetch("/admin/dashboard/stats");
