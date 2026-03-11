import { demoMessageTemplates } from "../data/demoData";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  if (!response.ok) {
    let message = "Váratlan API hiba történt.";

    try {
      const data = await response.json();
      if (data?.detail) {
        message = data.detail;
      }
    } catch {
      message = `API hiba: ${response.status}`;
    }

    throw new Error(message);
  }

  return response.json();
}

export function createGuestSession(payload) {
  return request("/session/guest", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getSessionMe(userId) {
  return request(`/session/me?user_id=${userId}`);
}

export function createPlan(payload) {
  return request("/plans", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getPlanMe(userId) {
  return request(`/plans/me?user_id=${userId}`);
}

export function createContact(payload) {
  return request("/contacts", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getContacts(userId) {
  return request(`/contacts?user_id=${userId}`);
}

export function updateContact(contactId, payload) {
  return request(`/contacts/${contactId}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  });
}

export function generateMessage(payload) {
  return request("/messages/generate", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getDashboard(userId) {
  return request(`/dashboard/me?user_id=${userId}`);
}

export function getMessageTemplates() {
  return Promise.resolve(demoMessageTemplates);
}
