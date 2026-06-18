import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Analytics } from "@vercel/analytics/react";
import App from './pages/App'
import Login from './pages/Login'
import AuthProvider, { RequireAuth } from './AuthProvider'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Analytics />
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/*" element={<RequireAuth><App /></RequireAuth>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
