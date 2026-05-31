import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Auth from './pages/Auth';
import Explore from './pages/Explore';
import CountryDetail from './pages/CountryDetail';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Login Route */}
        <Route path="/login" element={<Auth />} />

        {/* Protected Dashboard Area */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Explore />} />
          <Route path="/country/:code" element={<CountryDetail />} />
        </Route>

        {/* Fallback Redirection */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;