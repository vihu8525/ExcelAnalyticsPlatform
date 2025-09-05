import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import type { LoginPayload, AuthResponse } from '../types/auth';

interface AuthState {
  user: string | null;
  token: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: AuthState = {
  user: null,
  token: null,
  status: 'idle'
};

export const loginUser = createAsyncThunk(
  'auth/login',
  async (data: LoginPayload): Promise<AuthResponse> => {
    const response = await axios.post('http://localhost:5000/api/auth/login', data);
    return response.data;
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.username;
      state.status = 'succeeded';
    });
  }
});

export default authSlice.reducer;
