import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { claimsAPI } from '../../services/api'

export const submitClaim = createAsyncThunk('claims/submit', async (data, { rejectWithValue }) => {
  try { return (await claimsAPI.create(data)).data }
  catch (e) { return rejectWithValue(e.response?.data?.detail) }
})

export const fetchMyClaims = createAsyncThunk('claims/fetchMy', async (_, { rejectWithValue }) => {
  try { return (await claimsAPI.myClaims()).data }
  catch (e) { return rejectWithValue(e.response?.data?.detail) }
})

export const approveClaim = createAsyncThunk('claims/approve', async (id, { rejectWithValue }) => {
  try { return (await claimsAPI.approve(id)).data }
  catch (e) { return rejectWithValue(e.response?.data?.detail) }
})

export const rejectClaim = createAsyncThunk('claims/reject', async (id, { rejectWithValue }) => {
  try { return (await claimsAPI.reject(id)).data }
  catch (e) { return rejectWithValue(e.response?.data?.detail) }
})

const claimSlice = createSlice({
  name: 'claims',
  initialState: { myClaims: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyClaims.fulfilled, (s, { payload }) => { s.myClaims = payload })
      .addCase(submitClaim.fulfilled, (s, { payload }) => { s.myClaims.push(payload) })
  }
})

export default claimSlice.reducer
