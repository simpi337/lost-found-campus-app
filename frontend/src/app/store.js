import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import itemReducer from '../features/items/itemSlice'
import claimReducer from '../features/claims/claimSlice'
import notificationReducer from '../features/notifications/notificationSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    items: itemReducer,
    claims: claimReducer,
    notifications: notificationReducer,
  },
})
