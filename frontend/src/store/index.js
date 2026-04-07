import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import dashboardReducer from './slices/dashboardSlice';
import contactsReducer from './slices/contactsSlice';
import companiesReducer from './slices/companiesSlice';
import dealsReducer from './slices/dealsSlice';
import tasksReducer from './slices/tasksSlice';
import analyticsReducer from './slices/analyticsSlice';
import settingsReducer from './slices/settingsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    contacts: contactsReducer,
    companies: companiesReducer,
    deals: dealsReducer,
    tasks: tasksReducer,
    analytics: analyticsReducer,
    settings: settingsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['auth/setCredentials'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
