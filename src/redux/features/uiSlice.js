import { createSlice } from '@reduxjs/toolkit';
import { resetDashboard } from './resetDashboard';

const initialState = {
  isSidebarOpen: false,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(resetDashboard, () => initialState);
  },
});

export const { toggleSidebar } = uiSlice.actions;

export default uiSlice.reducer;
