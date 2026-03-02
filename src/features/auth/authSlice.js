import { createSlice } from '@reduxjs/toolkit';
import { AuthService } from '../../services/localStorage';

const user = AuthService.getCurrentUser();

const initialState = {
  user: user || null,
  isAuthenticated: !!user,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      AuthService.logout();
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;