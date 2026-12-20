// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { vi } from 'vitest';
import App from '../App';
import { makeStore } from '../store';

vi.mock('../api', () => {
  let tasks = [{ id: 1, title: 'Existing task', priority: 'low', status: 'todo' }];
  return {
    api: {
      list: async () => tasks,
      create: async (t) => {
        const task = { id: 2, status: 'todo', ...t, title: t.title.trim() };
        tasks = [...tasks, task];
        return task;
      },
      update: async (id, ch) => ({ ...tasks.find((t) => t.id === id), ...ch }),
      remove: async () => null,
    },
  };
});

const setup = () => render(<Provider store={makeStore()}><App /></Provider>);

describe('Sprint board UI', () => {
  it('renders tasks loaded from the API', async () => {
    setup();
    expect(await screen.findByText('Existing task')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('shows a validation message for an empty title', async () => {
    setup();
    await screen.findByText('Existing task');
    await userEvent.click(screen.getByRole('button', { name: /add task/i }));
    expect(screen.getByText(/please enter a title/i)).toBeInTheDocument();
  });

  it('adds a new task to the To do column', async () => {
    setup();
    await screen.findByText('Existing task');
    await userEvent.type(screen.getByLabelText(/new task/i), 'Write docs');
    await userEvent.click(screen.getByRole('button', { name: /add task/i }));
    expect(await screen.findByText('Write docs')).toBeInTheDocument();
  });
});
