import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { itemsAPI } from '../../services/api'

export const fetchItems = createAsyncThunk('items/fetchAll', async (params, { rejectWithValue }) => {
  try { return (await itemsAPI.list(params)).data }
  catch (e) { return rejectWithValue(e.response?.data?.detail) }
})

export const fetchItem = createAsyncThunk('items/fetchOne', async (id, { rejectWithValue }) => {
  try { return (await itemsAPI.get(id)).data }
  catch (e) { return rejectWithValue(e.response?.data?.detail) }
})

export const createItem = createAsyncThunk('items/create', async (data, { rejectWithValue }) => {
  try { return (await itemsAPI.create(data)).data }
  catch (e) { return rejectWithValue(e.response?.data?.detail) }
})

export const updateItem = createAsyncThunk('items/update', async ({ id, data }, { rejectWithValue }) => {
  try { return (await itemsAPI.update(id, data)).data }
  catch (e) { return rejectWithValue(e.response?.data?.detail) }
})

export const deleteItem = createAsyncThunk('items/delete', async (id, { rejectWithValue }) => {
  try { await itemsAPI.delete(id); return id }
  catch (e) { return rejectWithValue(e.response?.data?.detail) }
})

const itemSlice = createSlice({
  name: 'items',
  initialState: { list: [], current: null, loading: false, error: null },
  reducers: { clearCurrent(state) { state.current = null } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (s) => { s.loading = true })
      .addCase(fetchItems.fulfilled, (s, { payload }) => { s.loading = false; s.list = payload })
      .addCase(fetchItems.rejected, (s, { payload }) => { s.loading = false; s.error = payload })
      .addCase(fetchItem.fulfilled, (s, { payload }) => { s.current = payload })
      .addCase(createItem.fulfilled, (s, { payload }) => { s.list.unshift(payload) })
      .addCase(updateItem.fulfilled, (s, { payload }) => {
        s.list = s.list.map(i => i.id === payload.id ? payload : i)
        s.current = payload
      })
      .addCase(deleteItem.fulfilled, (s, { payload }) => {
        s.list = s.list.filter(i => i.id !== payload)
      })
  }
})

export const { clearCurrent } = itemSlice.actions
export default itemSlice.reducer
