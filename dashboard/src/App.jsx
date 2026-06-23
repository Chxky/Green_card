import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import EnrolCitizen from './pages/EnrolCitizen';
import IssueCredential from './pages/IssueCredential';
import VerifyCredential from './pages/VerifyCredential';

function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/login" element={<Navigate to="/" />} />
      <Route path="/register" element={<Navigate to="/" />} />
      <Route path="/" element={<Dashboard />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/enrol" element={<EnrolCitizen />} />
      <Route path="/issue" element={<IssueCredential />} />
      <Route path="/verify" element={<VerifyCredential />} />
    </Routes>
  );
}

export default App;
