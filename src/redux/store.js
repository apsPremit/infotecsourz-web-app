import { configureStore } from '@reduxjs/toolkit';
import timerReducer from './features/timeSlice';
import baseApi from './baseApi';
import profileImageReducer from './features/profileImageSlice';
import orderReducer from './features/orderSlice';
import uploadReducer from './features/uploadSlice';
import uiReducer from './features/uiSlice';

export const store = configureStore({
  reducer: {
    timer: timerReducer,
    profileImage: profileImageReducer,
    order: orderReducer,
    upload: uploadReducer,
    ui: uiReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // the photos hold their File, which can't be serialized
      serializableCheck: {
        ignoredActions: ['upload/setImages'],
        ignoredPaths: ['upload.images'],
      },
    }).concat(baseApi.middleware),
});
