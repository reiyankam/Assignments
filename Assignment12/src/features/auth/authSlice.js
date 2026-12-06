
import { createSlice } from "@reduxjs/toolkit";

const savedAuth =
  typeof localStorage !== "undefined"
    ? JSON.parse(localStorage.getItem("shopease-auth") || "{}")
    : {};

const authSlice = createSlice({
  name: "auth",

  initialState: {
    isLoggedIn: savedAuth.isLoggedIn || false,
    user: savedAuth.user || null,
  },

  reducers: {
    login(state, action) {
      state.isLoggedIn = true;
      state.user = action.payload;
    },

    logout(state) {
      state.isLoggedIn = false;
      state.user = null;
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
