import { Provider } from 'react-redux'
import { store } from './app/store'
import AppRoutes from './app/routes'
import { Toaster } from 'react-hot-toast'
import './shared/styles/global.css'

export default function App() {
  return (
    <Provider store={store}>
      <AppRoutes />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--bg-card)',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            fontSize: 14,
          },
          success: { iconTheme: { primary: '#22d3a5', secondary: 'var(--bg-card)' } },
          error: { iconTheme: { primary: '#ff5c6c', secondary: 'var(--bg-card)' } },
        }}
      />
    </Provider>
  )
}
