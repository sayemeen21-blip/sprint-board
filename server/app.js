import express from 'express';

export const STATUSES = ['todo', 'doing', 'done'];
export const PRIORITIES = ['low', 'medium', 'high'];

const seed = () => [
  { id: 1, title: 'Set up CI pipeline', priority: 'high', status: 'done' },
  { id: 2, title: 'Build REST API', priority: 'high', status: 'doing' },
  { id: 3, title: 'Write unit tests for reducers', priority: 'medium', status: 'todo' },
  { id: 4, title: 'Polish responsive layout', priority: 'low', status: 'todo' },
];

// createApp keeps state inside the closure so every test gets a fresh API.
export function createApp() {
  const app = express();
  app.use(express.json());

  let tasks = seed();
  let nextId = tasks.length + 1;

  const validate = ({ title, priority, status }, partial = false) => {
    if (!partial || title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) return 'title is required';
    }
    if (priority !== undefined && !PRIORITIES.includes(priority)) return 'invalid priority';
    if (status !== undefined && !STATUSES.includes(status)) return 'invalid status';
    return null;
  };

  app.get('/api/tasks', (_req, res) => res.json(tasks));

  app.post('/api/tasks', (req, res) => {
    const error = validate(req.body);
    if (error) return res.status(400).json({ error });
    const task = {
      id: nextId++,
      title: req.body.title.trim(),
      priority: req.body.priority ?? 'medium',
      status: req.body.status ?? 'todo',
    };
    tasks.push(task);
    res.status(201).json(task);
  });

  app.patch('/api/tasks/:id', (req, res) => {
    const task = tasks.find((t) => t.id === Number(req.params.id));
    if (!task) return res.status(404).json({ error: 'task not found' });
    const error = validate(req.body, true);
    if (error) return res.status(400).json({ error });
    const { title, priority, status } = req.body;
    if (title !== undefined) task.title = title.trim();
    if (priority !== undefined) task.priority = priority;
    if (status !== undefined) task.status = status;
    res.json(task);
  });

  app.delete('/api/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!tasks.some((t) => t.id === id)) return res.status(404).json({ error: 'task not found' });
    tasks = tasks.filter((t) => t.id !== id);
    res.status(204).end();
  });

  return app;
}
