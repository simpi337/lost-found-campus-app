import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authAPI } from '../../services/api'

export const loginUser = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try {
    const res = await authAPI.login(data)
    localStorage.setItem('token', res.data.access_token)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.detail || 'Login failed')
  }
})

export const registerUser = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  try {
    const res = await authAPI.register(data)
    localStorage.setItem('token', res.data.access_token)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data?.detail || 'Registration failed')
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token'),
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null
      state.token = null
      localStorage.removeItem('token')
    },
    clearError(state) { state.error = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null })
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        state.loading = false; state.user = payload.user; state.token = payload.access_token
      })
      .addCase(loginUser.rejected, (state, { payload }) => { state.loading = false; state.error = payload })
      .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null })
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        state.loading = false; state.user = payload.user; state.token = payload.access_token
      })
      .addCase(registerUser.rejected, (state, { payload }) => { state.loading = false; state.error = payload })
  }
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
