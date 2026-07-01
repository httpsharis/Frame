// store/index.ts

import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '@/store/api/api';

// Factory function prevents state leaking between users on the server
export function makeStore() {
  return configureStore({
    reducer: {
      // All injected endpoints (omdb, tracker, dashboard) 
      // automatically attach to this reducer path
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        // Disable serializable check because RTK Query uses Dates/undefined
        serializableCheck: false,
      }).concat(baseApi.middleware),
  });
}

// Infer types from the store
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];