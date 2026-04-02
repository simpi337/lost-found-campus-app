import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { notificationsAPI } from '../../services/api'

export const fetchNotifications = createAsyncThunk('notifications/fetch', async () => {
  return (await notificationsAPI.list()).data
})

export const markRead = createAsyncThunk('notifications/markRead', async (id) => {
  await notificationsAPI.markRead(id); return id
})

export const markAllRead = createAsyncThunk('notifications/markAllRead', async () => {
  await notificationsAPI.markAllRead()
})

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.fulfilled, (s, { payload }) => { s.list = payload })
      .addCase(markRead.fulfilled, (s, { payload }) => {
        s.list = s.list.map(n => n.id === payload ? { ...n, is_read: true } : n)
      })
      .addCase(markAllRead.fulfilled, (s) => {
        s.list = s.list.map(n => ({ ...n, is_read: true }))
      })
  }
})

export default notificationSlice.reducer
