import request from 'supertest';
import { createApp } from './app.js';

describe('Tasks REST API', () => {
  it('lists seeded tasks', async () => {
    const res = await request(createApp()).get('/api/tasks');
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('creates a task with defaults', async () => {
    const res = await request(createApp()).post('/api/tasks').send({ title: '  New task ' });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ title: 'New task', priority: 'medium', status: 'todo' });
  });

  it('rejects an empty title with 400', async () => {
    const res = await request(createApp()).post('/api/tasks').send({ title: '   ' });
    expect(res.status).toBe(400);
  });

  it('moves a task to another column', async () => {
    const app = createApp();
    const res = await request(app).patch('/api/tasks/3').send({ status: 'doing' });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('doing');
  });

  it('rejects an invalid status and unknown ids', async () => {
    const app = createApp();
    expect((await request(app).patch('/api/tasks/3').send({ status: 'nope' })).status).toBe(400);
    expect((await request(app).patch('/api/tasks/999').send({ status: 'done' })).status).toBe(404);
  });

  it('deletes a task', async () => {
    const app = createApp();
    expect((await request(app).delete('/api/tasks/1')).status).toBe(204);
    expect((await request(app).delete('/api/tasks/1')).status).toBe(404);
  });
});
