import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import StaffDashboard from './pages/staff/StaffDashboard';
import MemberDashboard from './pages/member/MemberDashboard';
import MembershipManagement from './pages/admin/MembershipManagement';
import BillingManagement from './pages/admin/BillingManagement';
import MySubscription from './pages/member/MySubscription';
import AttendanceTracking from './pages/staff/AttendanceTracking';
import ClassSchedule from './pages/member/ClassSchedule';
import ReportingDashboard from './pages/admin/ReportingDashboard';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import { useAuth } from './contexts/AuthContext';
import './App.css';

function App() {
  const { profile } = useAuth();

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route path="/admin/*" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout role="admin">
              <Routes>
                <Route index element={<AdminDashboard />} />
                <Route path="memberships" element={<MembershipManagement />} />
                <Route path="billing" element={<BillingManagement />} />
                <Route path="staff" element={<div>Staff Management (Coming Soon)</div>} />
                <Route path="members" element={<div>Member Management (Coming Soon)</div>} />
                <Route path="reports" element={<ReportingDashboard />} />
                <Route path="settings" element={<div>Settings (Coming Soon)</div>} />
              </Routes>
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* Staff Routes */}
        <Route path="/staff/*" element={
          <ProtectedRoute allowedRoles={['staff']}>
            <DashboardLayout role="staff">
              <Routes>
                <Route index element={<StaffDashboard />} />
                <Route path="attendance" element={<AttendanceTracking />} />
                <Route path="members" element={<div>My Members (Coming Soon)</div>} />
                <Route path="classes" element={<div>Classes (Coming Soon)</div>} />
                <Route path="workouts" element={<div>Workouts (Coming Soon)</div>} />
              </Routes>
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* Member Routes */}
        <Route path="/member/*" element={
          <ProtectedRoute allowedRoles={['member']}>
            <DashboardLayout role="member">
              <Routes>
                <Route index element={<MemberDashboard />} />
                <Route path="subscription" element={<MySubscription />} />
                <Route path="schedule" element={<ClassSchedule />} />
                <Route path="workout" element={<div>Workout Plan (Coming Soon)</div>} />
                <Route path="profile" element={<div>Profile (Coming Soon)</div>} />
              </Routes>
            </DashboardLayout>
          </ProtectedRoute>
        } />

        {/* Default Redirect */}
        <Route path="/" element={
          profile ? (
            <Navigate to={`/${profile.role}`} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        } />
      </Routes>
    </Router>
  );
}

export default App;
