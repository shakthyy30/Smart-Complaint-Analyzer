import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ComplaintForm from './pages/ComplaintForm';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <div style={{ fontFamily: 'Inter, sans-serif', minHeight: '100vh', background: '#f8fafc' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<ComplaintForm />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
