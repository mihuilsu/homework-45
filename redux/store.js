import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './slices/todoSlice.js';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});