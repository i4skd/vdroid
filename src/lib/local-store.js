// Standalone storage: everything lives in this browser's localStorage.
// No account, no server, no network calls.

const INSTANCES_KEY = "vdroid:instances";
const SETUP_KEY = "vdroid:setup-progress";

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function newId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export const localStore = {
  instances: {
    async list() {
      const items = read(INSTANCES_KEY, []);
      return [...items].sort((a, b) =>
        String(b.created_date).localeCompare(String(a.created_date)),
      );
    },
    async get(id) {
      return read(INSTANCES_KEY, []).find((item) => item.id === id) ?? null;
    },
    async create(record) {
      const item = { ...record, id: newId(), created_date: new Date().toISOString() };
      write(INSTANCES_KEY, [item, ...read(INSTANCES_KEY, [])]);
      return item;
    },
    async delete(id) {
      write(INSTANCES_KEY, read(INSTANCES_KEY, []).filter((item) => item.id !== id));
    },
  },
  setupProgress: {
    async list() {
      return read(SETUP_KEY, []);
    },
    async set(stepKey, completed) {
      const items = read(SETUP_KEY, []);
      const existing = items.find((item) => item.step_key === stepKey);
      const next = existing
        ? items.map((item) => (item.step_key === stepKey ? { ...item, completed } : item))
        : [...items, { id: newId(), step_key: stepKey, completed }];
      write(SETUP_KEY, next);
      return next.find((item) => item.step_key === stepKey);
    },
  },
};
