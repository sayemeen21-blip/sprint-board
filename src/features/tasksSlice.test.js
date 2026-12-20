import { vi } from 'vitest';
import { makeStore } from '../store';
import reducer, {
  addTask, fetchTasks, moveTask, removeTask, selectByStatus, selectProgress, selectVisible, setPriorityFilter,
} from './tasksSlice';

vi.mock('../api', () => ({
  api: {
    list: vi.fn(async () => [
      { id: 1, title: 'A', priority: 'high', status: 'todo' },
      { id: 2, title: 'B', priority: 'low', status: 'done' },
    ]),
    create: vi.fn(async (t) => ({ id: 3, status: 'todo', ...t })),
    update: vi.fn(async (id, ch) => ({ id, title: 'A', priority: 'high', status: 'todo', ...ch })),
    remove: vi.fn(async () => null),
  },
}));

describe('tasksSlice', () => {
  it('has a sensible initial state', () => {
    expect(reducer(undefined, { type: '@@init' })).toMatchObject({ items: [], loading: 'idle', priorityFilter: 'all' });
  });

  it('loads, adds, moves and removes tasks', async () => {
    const store = makeStore();
    await store.dispatch(fetchTasks());
    expect(store.getState().tasks.items).toHaveLength(2);

    await store.dispatch(addTask({ title: 'C', priority: 'medium' }));
    expect(store.getState().tasks.items).toHaveLength(3);

    await store.dispatch(moveTask({ id: 1, status: 'doing' }));
    expect(store.getState().tasks.items.find((t) => t.id === 1).status).toBe('doing');

    await store.dispatch(removeTask(2));
    expect(store.getState().tasks.items.map((t) => t.id)).toEqual([1, 3]);
  });

  it('computes progress and filters by priority', async () => {
    const store = makeStore();
    await store.dispatch(fetchTasks());
    expect(selectProgress(store.getState())).toEqual({ done: 1, total: 2, percent: 50 });

    store.dispatch(setPriorityFilter('high'));
    expect(selectVisible(store.getState())).toHaveLength(1);
    expect(selectByStatus('done')(store.getState())).toHaveLength(0);
  });
});
