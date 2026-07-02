import { createSlice } from "@reduxjs/toolkit";

const persistedUser = sessionStorage.getItem("saas_user");

const initialState = {
  isAuthenticated: Boolean(persistedUser),
  user: persistedUser ? JSON.parse(persistedUser) : null,
  notifications: [
    { id: 1, title: "Billing update", read: false },
    { id: 2, title: "Stock change", read: false },
    { id: 3, title: "Account activity", read: true },
  ],
  ui: {
    notificationCenterOpen: true,
  },
};

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      sessionStorage.setItem("saas_user", JSON.stringify(action.payload));
    },
    clearSession: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      sessionStorage.removeItem("saas_user");
    },
    toggleNotificationCenter: (state) => {
      state.ui.notificationCenterOpen = !state.ui.notificationCenterOpen;
    },
  },
});

export const { setSession, clearSession, toggleNotificationCenter } = slice.actions;
export default slice.reducer;
