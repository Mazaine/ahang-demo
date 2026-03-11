import { demoContacts, demoMessageTemplates, demoUser } from "../data/demoData";

const STORAGE_KEY = "harom-ember-demo-state";
const SESSION_KEY = "userId";

function randomDelay() {
  return 200 + Math.floor(Math.random() * 200);
}

function wait() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, randomDelay());
  });
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function buildInitialState() {
  return {
    user: clone(demoUser),
    contacts: clone(demoContacts),
    messageTemplates: clone(demoMessageTemplates),
    messageLog: []
  };
}

function ensureState() {
  const rawState = localStorage.getItem(STORAGE_KEY);

  if (rawState) {
    const parsedState = JSON.parse(rawState);
    if (!localStorage.getItem(SESSION_KEY)) {
      localStorage.setItem(SESSION_KEY, String(parsedState.user.id));
    }
    return parsedState;
  }

  const initialState = buildInitialState();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
  localStorage.setItem(SESSION_KEY, String(initialState.user.id));
  return initialState;
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function notFound(message) {
  throw new Error(message);
}

function getCompletedContacts(contacts) {
  return contacts.filter((contact) => ["emlékeztetve", "ígérte"].includes(contact.status)).length;
}

function buildDashboard(state) {
  const contactsCompleted = getCompletedContacts(state.contacts);

  return {
    user: clone(state.user),
    contacts_total: state.contacts.length,
    contacts_completed: contactsCompleted,
    planned_vote_time: state.user.planned_vote_time,
    pledge_completed: state.user.pledge_completed,
    estimated_chain_size: Math.max(6, state.contacts.length * 3 + contactsCompleted)
  };
}

export async function createGuestSession(payload) {
  await wait();
  const state = ensureState();

  state.user.nickname = payload.nickname?.trim() || state.user.nickname || "Vendég";
  saveState(state);
  localStorage.setItem(SESSION_KEY, String(state.user.id));

  return clone(state.user);
}

export async function getSessionMe(userId) {
  await wait();
  const state = ensureState();

  if (Number(userId) !== state.user.id) {
    notFound("Felhasználó nem található.");
  }

  return clone(state.user);
}

export async function createPlan(payload) {
  await wait();
  const state = ensureState();

  if (Number(payload.user_id) !== state.user.id) {
    notFound("Felhasználó nem található.");
  }

  state.user.planned_vote_time = payload.planned_vote_time;
  state.user.pledge_completed = payload.pledge_completed;
  saveState(state);

  return {
    id: state.user.id,
    planned_vote_time: state.user.planned_vote_time,
    pledge_completed: state.user.pledge_completed
  };
}

export async function getPlanMe(userId) {
  await wait();
  const state = ensureState();

  if (Number(userId) !== state.user.id) {
    notFound("Felhasználó nem található.");
  }

  return {
    id: state.user.id,
    planned_vote_time: state.user.planned_vote_time,
    pledge_completed: state.user.pledge_completed
  };
}

export async function createContact(payload) {
  await wait();
  const state = ensureState();

  if (Number(payload.user_id) !== state.user.id) {
    notFound("Felhasználó nem található.");
  }

  const nextContact = {
    id: Math.max(0, ...state.contacts.map((contact) => contact.id)) + 1,
    user_id: state.user.id,
    first_name: payload.first_name,
    relation_type: payload.relation_type,
    status: payload.status || "tervezett",
    created_at: new Date().toISOString()
  };

  state.contacts.push(nextContact);
  saveState(state);
  return clone(nextContact);
}

export async function getContacts(userId) {
  await wait();
  const state = ensureState();

  if (Number(userId) !== state.user.id) {
    notFound("Felhasználó nem található.");
  }

  return clone(state.contacts);
}

export async function updateContact(contactId, payload) {
  await wait();
  const state = ensureState();
  const contact = state.contacts.find((item) => item.id === Number(contactId));

  if (!contact) {
    notFound("Kapcsolat nem található.");
  }

  Object.assign(contact, payload);
  saveState(state);
  return clone(contact);
}

export async function generateMessage(payload) {
  await wait();
  const state = ensureState();

  const message = `Szia ${payload.contact_name}! Én már beterveztem, hogy ${state.user.planned_vote_time.toLowerCase()} elmegyek szavazni. Azért írok, mert ${payload.relation_type}ként fontos vagy nekem. Ha neked is jó, kérlek jelezz vissza, és emlékeztess még három embert ${payload.channel} üzenetben.`;

  state.messageLog.push({
    id: state.messageLog.length + 1,
    channel: payload.channel,
    message,
    created_at: new Date().toISOString()
  });
  saveState(state);

  return {
    channel: payload.channel,
    message
  };
}

export async function getDashboard(userId) {
  await wait();
  const state = ensureState();

  if (Number(userId) !== state.user.id) {
    notFound("Felhasználó nem található.");
  }

  return buildDashboard(state);
}

export async function getMessageTemplates() {
  await wait();
  const state = ensureState();
  return clone(state.messageTemplates);
}
