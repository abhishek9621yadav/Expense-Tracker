import { getAccessTokenFromLocalStorage } from "./LocalStorageService";

export const buildAuthHeaders = (extra = {}) => {
  const token = getAccessTokenFromLocalStorage();

  if (!token) {
    const error = new Error("No access token found. Please log in again.");
    error.status = 401;
    throw error;
  }

  return {
    Authorization: `Bearer ${token}`,
    ...extra,
  };
};

const handleApiResponse = async (response) => {
  if (response.status === 401 || response.status === 403) {
    const errorData = await response.json().catch(() => ({}));
    const error = new Error(errorData.message || "You are not authorized to perform this action.");
    error.status = response.status;
    throw error;
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const error = new Error(errorData.message || "Request failed.");
    error.status = response.status;
    throw error;
  }

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json();
  }

  return {};
};

export const getExpenses = async (minPrice = "", maxPrice = "", fromDate = "", toDate = "") => {
  const response = await fetch(`/api/expenses?minPrice=${minPrice}&maxPrice=${maxPrice}&fromDate=${fromDate}&toDate=${toDate}`, {
    method: "GET",
    headers: buildAuthHeaders(),
  });

  return handleApiResponse(response);
};

export const getSortedExpenses = async (fromDate = "", toDate = "") => {
  const response = await fetch(`/api/expenses?fromDate=${fromDate}&toDate=${toDate}`, {
    method: "GET",
    headers: buildAuthHeaders(),
  });

  return handleApiResponse(response);
};

export const getDeletedExpenses = async (params = {}) => {
  const query = new URLSearchParams({
    page: String(params.page || 1),
    limit: String(params.limit || 10),
    ...(params.q ? { q: params.q } : {}),
    ...(params.category && params.category !== "all" ? { category: params.category } : {}),
    ...(params.startDate ? { startDate: params.startDate } : {}),
    ...(params.endDate ? { endDate: params.endDate } : {}),
    ...(params.sortBy ? { sortBy: params.sortBy } : {}),
    ...(params.sortDir ? { sortDir: params.sortDir } : {}),
  });

  const response = await fetch(`/api/expenses/deleted?${query.toString()}`, {
    method: "GET",
    headers: buildAuthHeaders(),
  });

  return handleApiResponse(response);
};

export const createExpense = async (expenseData) => {
  const response = await fetch("/api/expenses", {
    method: "POST",
    headers: buildAuthHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(expenseData),
  });

  return handleApiResponse(response);
};

export const deleteExpenses = async (expenseId) => {
  const response = await fetch(`/api/expenses/${expenseId}`, {
    method: "DELETE",
    headers: buildAuthHeaders(),
  });

  return handleApiResponse(response);
};

export const restoreDeletedExpenses = async (ids) => {
  const response = await fetch("/api/expenses/restore", {
    method: "POST",
    headers: buildAuthHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify({ ids }),
  });

  return handleApiResponse(response);
};

export const permanentlyDeleteExpenses = async (ids) => {
  const response = await fetch("/api/expenses/hard-delete", {
    method: "DELETE",
    headers: buildAuthHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify({ ids }),
  });

  return handleApiResponse(response);
};

export const updateExpense = async (expenseId, expenseData) => {
  const response = await fetch(`/api/expenses/${expenseId}`, {
    method: "PUT",
    headers: buildAuthHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(expenseData),
  });

  return handleApiResponse(response);
};