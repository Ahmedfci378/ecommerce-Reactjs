import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    users: 'Amr Magdy',
    isLogin: false,
  },
  reducers: {
    login(state, action) {
      console.log(action);
      state.isLogin = true;
    },

    logout(state, action) {
      state.isLogin = false;
    },
  },
});

export const { login, logout } = userSlice.actions;
export const userReducer = userSlice.reducer;
