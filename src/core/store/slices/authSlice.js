import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const initialState = {
  token: Cookies.get("token") ?? null,
  userId: Cookies.get("userId") ?? null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },

    setUserId: (state, action) => {
      state.userId = action.payload;
    },

    logout: (state) => {
      state.token = null;
      state.userId = null;
    },
  },
});

export const { setToken, setUserId, logout } = authSlice.actions;

export default authSlice.reducer;
