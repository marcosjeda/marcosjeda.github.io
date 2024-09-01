import React from 'react'
import ReactDOM from 'react-dom/client'
import './scss/app.scss'
import { AppRouterProvider } from './router/RouterProvider.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
      <AppRouterProvider />
  </React.StrictMode>,
)
