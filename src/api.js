// Two interchangeable data sources behind one interface:
//  - remote: talks to the Express REST API (local development)
//  - mock:   keeps tasks in localStorage so the static GitHub Pages demo works without a server
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
const KEY = 'sprint-board-tasks';

const seed = [
  { id: 1, title: 'Set up CI pipeline', priority: 'high', status: 'done' },
  { id: 2, title: 'Build REST API', priority: 'high', status: 'doing' },
  { id: 3, title: 'Write unit tests for reducers', priority: 'medium', status: 'todo' },
  { id: 4, title: 'Polish responsive layout', priority: 'low', status: 'todo' },
];

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? seed;
  } catch {
    return seed;
  }
};
const write = (tasks) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch {
    /* storage unavailable: keep working in memory only */
  }
};

export const mockApi = {
  async list() {
    return read();
  },
  async create({ title, priority = 'medium' }) {
    const tasks = read();
    const task = { id: Math.max(0, ...tasks.map((t) => t.id)) + 1, title: title.trim(), priority, status: 'todo' };
    write([...tasks, task]);
    return task;
  },
  async update(id, changes) {
    const tasks = read().map((t) => (t.id === id ? { ...t, ...changes } : t));
    write(tasks);
    return tasks.find((t) => t.id === id);
  },
  async remove(id) {
    write(read().filter((t) => t.id !== id));
  },
};

async function request(path, options) {
  const res = await fetch(`/api${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

export const remoteApi = {
  list: () => request('/tasks'),
  create: (task) => request('/tasks', { method: 'POST', body: JSON.stringify(task) }),
  update: (id, changes) => request(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(changes) }),
  remove: (id) => request(`/tasks/${id}`, { method: 'DELETE' }),
};

export const api = USE_MOCK ? mockApi : remoteApi;
