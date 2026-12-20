import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './features/tasksSlice';

export const makeStore = (preloadedState) => configureStore({ reducer: { tasks: tasksReducer }, preloadedState });
export const store = makeStore();
