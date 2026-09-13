import { buildAuthHeaders } from "./ExpenseService";

export const createUser = async (userObject) => {
  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userObject),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const error = new Error(errorData.message || "Failed to create user");
    error.status = response.status;
    throw error;
  }

  return response.json();
};

export const getUserProfile = async () => {
  const res = await fetch("/api/user/profile", {
    method: "GET",
    headers: buildAuthHeaders(),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const error = new Error(errorData.message || "Failed to get user profile");
    error.status = res.status;
    throw error;
  }

  return res.json();
};

export const updateUserProfile = async (data) => {
  const res = await fetch("/api/user/profile", {
    method: "PUT",
    headers: buildAuthHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const error = new Error(errorData.message || "Failed to update user profile");
    error.status = res.status;
    throw error;
  }

  return res.json();
};

export const deleteAvatar = async () => {
  const res = await fetch("/api/user/avatar", {
    method: "DELETE",
    headers: buildAuthHeaders(),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const error = new Error(errorData.message || "Failed to delete avatar");
    error.status = res.status;
    throw error;
  }

  return res.json();
};