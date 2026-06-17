import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Signup from './pages/Signup';
import UpdatePassword from './pages/UpdatePassword';

import StoreListing from './pages/user/StoreListing';

import AdminDashboard from './pages/admin/AdminDashboard';
import UserList from './pages/admin/UserList';
import UserDetail from './pages/admin/UserDetail';
import StoreList from './pages/admin/StoreList';
import AddUser from './pages/admin/AddUser';
import AddStore from './pages/admin/AddStore';

import OwnerDashboard from './pages/storeOwner/OwnerDashboard';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/update-password" element={
          <ProtectedRoute allowedRoles={['normal', 'admin', 'store_owner']}>
            <UpdatePassword />
          </ProtectedRoute>
        } />

        {/* Normal user */}
        <Route path="/stores" element={
          <ProtectedRoute allowedRoles={['normal']}><StoreListing /></ProtectedRoute>
        } />

        {/* Admin */}
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute allowedRoles={['admin']}><UserList /></ProtectedRoute>
        } />
        <Route path="/admin/users/:id" element={
          <ProtectedRoute allowedRoles={['admin']}><UserDetail /></ProtectedRoute>
        } />
        <Route path="/admin/stores" element={
          <ProtectedRoute allowedRoles={['admin']}><StoreList /></ProtectedRoute>
        } />
        <Route path="/admin/add-user" element={
          <ProtectedRoute allowedRoles={['admin']}><AddUser /></ProtectedRoute>
        } />
        <Route path="/admin/add-store" element={
          <ProtectedRoute allowedRoles={['admin']}><AddStore /></ProtectedRoute>
        } />

        {/* Store owner */}
        <Route path="/owner" element={
          <ProtectedRoute allowedRoles={['store_owner']}><OwnerDashboard /></ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </>
  );
}
