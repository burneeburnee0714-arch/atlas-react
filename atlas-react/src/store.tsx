import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    // Хэрэв та одоогоор reducer хийгээгүй бол доорх шиг түр хуурамч reducer үлдээж болно
    dummy: (state = {}) => state,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;