import * as api from "./api";
import * as mockApi from "./mockApi";

export const isDemoMode = import.meta.env.VITE_DEMO_MODE === "true";

const provider = isDemoMode ? mockApi : api;

export function getCurrentUserId() {
  const value = localStorage.getItem("userId");
  return value ? Number(value) : null;
}

export async function ensureUserId() {
  const existingUserId = getCurrentUserId();
  if (existingUserId) {
    return existingUserId;
  }

  if (!isDemoMode) {
    return null;
  }

  const user = await provider.createGuestSession({ nickname: "Ági, 34" });
  localStorage.setItem("userId", String(user.id));
  return user.id;
}

export const createGuestSession = provider.createGuestSession;
export const getSessionMe = provider.getSessionMe;
export const createPlan = provider.createPlan;
export const getPlanMe = provider.getPlanMe;
export const createContact = provider.createContact;
export const getContacts = provider.getContacts;
export const updateContact = provider.updateContact;
export const generateMessage = provider.generateMessage;
export const getDashboard = provider.getDashboard;
export const getMessageTemplates = provider.getMessageTemplates ?? (async () => []);
