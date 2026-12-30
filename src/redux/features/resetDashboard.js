import { createAction } from '@reduxjs/toolkit';

// Sent when the customer leaves the dashboard, so the next order starts empty.
export const resetDashboard = createAction('dashboard/reset');
