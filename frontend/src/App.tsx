import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AddEquipment from './pages/AddEquipment';
import MainMenu from './pages/MainMenu';
import EquipmentActions from './pages/EquipmentActions';
import AddNewEquipment from './pages/AddNewEquipment';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>;
  }
  
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/equipment/add" 
              element={
                <ProtectedRoute>
                  <AddEquipment />
                </ProtectedRoute>
              } 
            />
            <Route 
            path="/main-menu" 
            element={
              <ProtectedRoute>
                <MainMenu />
              </ProtectedRoute>
            } 
            />

            <Route 
            path="/equipment/add-new" 
            element={
              <ProtectedRoute>
                <AddNewEquipment />
              </ProtectedRoute>
            } 
          />

            <Route 
            path="/equipment-actions" 
            element={
              <ProtectedRoute>
                <EquipmentActions />
              </ProtectedRoute>
            } 
          />



            <Route path="/" element={<Navigate to="/main-menu" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;