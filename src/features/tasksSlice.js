import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { api } from '../api';

export const COLUMNS = [
  { id: 'todo', label: 'To do' },
  { id: 'doing', label: 'In progress' },
  { id: 'done', label: 'Done' },
];

export const fetchTasks = createAsyncThunk('tasks/fetch', () => api.list());
export const addTask = createAsyncThunk('tasks/add', (task) => api.create(task));
export const moveTask = createAsyncThunk('tasks/move', async ({ id, status }) => api.update(id, { status }));
export const removeTask = createAsyncThunk('tasks/remove', async (id) => {
  await api.remove(id);
  return id;
});

const initialState = { items: [], loading: 'idle', error: null, priorityFilter: 'all' };

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setPriorityFilter(state, action) {
      state.priorityFilter = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = 'loading';
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = 'loaded';
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.error.message;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(moveTask.fulfilled, (state, action) => {
        const i = state.items.findIndex((t) => t.id === action.payload.id);
        if (i !== -1) state.items[i] = action.payload;
      })
      .addCase(removeTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      })
      .addMatcher(
        (action) => action.type.endsWith('/rejected') && !action.type.startsWith('tasks/fetch'),
        (state, action) => {
          state.error = action.error.message;
        },
      );
  },
});

export const { setPriorityFilter, clearError } = tasksSlice.actions;
export default tasksSlice.reducer;

// Selectors
const selectItems = (s) => s.tasks.items;
export const selectFilter = (s) => s.tasks.priorityFilter;

export const selectVisible = createSelector([selectItems, selectFilter], (items, filter) =>
  filter === 'all' ? items : items.filter((t) => t.priority === filter),
);

export const selectByStatus = (status) =>
  createSelector([selectVisible], (visible) => visible.filter((t) => t.status === status));

export const selectProgress = createSelector([selectItems], (items) => {
  const done = items.filter((t) => t.status === 'done').length;
  return { done, total: items.length, percent: items.length ? Math.round((done / items.length) * 100) : 0 };
});
