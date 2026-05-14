import axios from "axios";

const API_BASE = "http://localhost:9092";

// Helper to get token from localStorage
function getAuthHeader() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// GET request
export async function apiGet(url) {
  const response = await fetch(API_BASE + url, {
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || response.statusText);
  }

  return await response.json();
}

// POST request
export async function apiPost(url, data) {
  const response = await fetch(API_BASE + url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || response.statusText);
  }

  return await response.json();
}

// PUT request (for editing/updating)
export async function apiPut(url, data) {
  const response = await fetch(API_BASE + url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || response.statusText);
  }

  return await response.json();
}

// DELETE request (for deleting customers/interactions)
export async function apiDelete(url) {
  const response = await fetch(API_BASE + url, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeader(),
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || response.statusText);
  }

  try {
    return await response.json();
  } catch {
    return true;
  }
}
