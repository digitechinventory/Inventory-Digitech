import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import Toast from './components/Toast';

// Core Eager Layout, Auth & Main Entry
import IronNestLayout from './layouts/IronNestLayout';
import StartupSplashScreen from './components/common/StartupSplashScreen';
import Dashboard from './pages/Dashboard';
import AuthPage from './pages/AuthPage';

// Lazy-loaded Route Modules (Code-Splitting)
const MOSPage = lazy(() => import('./pages/MOSPage'));
const InventoryPage = lazy(() => import('./pages/InventoryPage'));
const MaterialRequestPage = lazy(() => import('./pages/MaterialRequestPage'));
const ToolLoansPage = lazy(() => import('./pages/ToolLoansPage'));
const StockOpnamePage = lazy(() => import('./pages/StockOpnamePage'));
const AssetLifecyclePage = lazy(() => import('./pages/AssetLifecyclePage'));
const InventoryLedgerPage = lazy(() => import('./pages/InventoryLedgerPage'));
const ReportsPage = lazy(() => import('./pages/ReportsPage'));
const UsersPage = lazy(() => import('./pages/UsersPage'));
const AccountSettingsPage = lazy(() => import('./pages/AccountSettingsPage'));
const AssetTrackingPage = lazy(() => import('./pages/AssetTrackingPage'));
const AgendaCalendarPage = lazy(() => import('./pages/AgendaCalendarPage'));
const ProjectInventoryPage = lazy(() => import('./pages/ProjectInventoryPage'));
const SuperadminDashboard = lazy(() => import('./pages/superadmin/SuperadminDashboard'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const UserDashboard = lazy(() => import('./pages/user/UserDashboard'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30000,
    }
  }
});

// Protected Route Guard
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Strict Role-Based Route Guard (RBAC)
function RoleRoute({ allowedRoles, children }) {
  const { user, role } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  const currentRole = role || 'User';
  if (!allowedRoles.includes(currentRole)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function AppRoutes() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[60vh] text-xs font-mono text-slate-400">
          Memuat modul...
        </div>
      }
    >
      <Routes>
      {/* Public Login & Register Route */}
      <Route path="/login" element={<AuthPage />} />

      {/* Main IMS Application Layout */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <IronNestLayout />
          </ProtectedRoute>
        }
      >
        {/* Dynamic Role-Based Adaptive Dashboard */}
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route
          path="overview"
          element={
            <RoleRoute allowedRoles={['Superadmin']}>
              <Dashboard mode="overview" />
            </RoleRoute>
          }
        />
        <Route
          path="superadmin"
          element={
            <RoleRoute allowedRoles={['Superadmin']}>
              <SuperadminDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="admin"
          element={
            <RoleRoute allowedRoles={['Admin', 'Superadmin']}>
              <AdminDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="user"
          element={
            <RoleRoute allowedRoles={['User', 'Admin', 'Superadmin']}>
              <UserDashboard />
            </RoleRoute>
          }
        />

        {/* Modules (Strict RBAC Role Separation) */}
        <Route path="mos" element={<MOSPage />} />
        <Route
          path="mr"
          element={
            <RoleRoute allowedRoles={['User', 'Admin', 'Superadmin']}>
              <MaterialRequestPage />
            </RoleRoute>
          }
        />
        <Route
          path="inventory"
          element={
            <RoleRoute allowedRoles={['Admin', 'Superadmin']}>
              <InventoryPage />
            </RoleRoute>
          }
        />
        <Route path="project-inventory" element={<ProjectInventoryPage />} />
        <Route path="inventory-khusus" element={<ProjectInventoryPage />} />
        <Route path="projects" element={<ProjectInventoryPage />} />
        <Route
          path="katalog"
          element={
            <RoleRoute allowedRoles={['Admin', 'Superadmin']}>
              <InventoryPage />
            </RoleRoute>
          }
        />
        <Route
          path="catalog"
          element={
            <RoleRoute allowedRoles={['Admin', 'Superadmin']}>
              <InventoryPage />
            </RoleRoute>
          }
        />
        <Route path="warehouses" element={<Navigate to="/project-inventory" replace />} />
        <Route
          path="tools"
          element={
            <RoleRoute allowedRoles={['User', 'Admin', 'Superadmin']}>
              <ToolLoansPage />
            </RoleRoute>
          }
        />
        <Route
          path="opname"
          element={
            <RoleRoute allowedRoles={['Admin', 'Superadmin']}>
              <StockOpnamePage />
            </RoleRoute>
          }
        />
        <Route
          path="lifecycle"
          element={
            <RoleRoute allowedRoles={['Superadmin']}>
              <AssetLifecyclePage />
            </RoleRoute>
          }
        />
        <Route
          path="ledger"
          element={
            <RoleRoute allowedRoles={['Superadmin']}>
              <InventoryLedgerPage />
            </RoleRoute>
          }
        />
        <Route
          path="reports"
          element={
            <RoleRoute allowedRoles={['Superadmin']}>
              <ReportsPage />
            </RoleRoute>
          }
        />
        <Route
          path="users"
          element={
            <RoleRoute allowedRoles={['Superadmin']}>
              <UsersPage />
            </RoleRoute>
          }
        />
        <Route path="settings" element={<AccountSettingsPage />} />
        <Route path="account" element={<AccountSettingsPage />} />
        <Route path="profile" element={<AccountSettingsPage />} />
        <Route
          path="tracking"
          element={
            <RoleRoute allowedRoles={['Superadmin']}>
              <AssetTrackingPage />
            </RoleRoute>
          }
        />
        <Route
          path="asset-tracking"
          element={
            <RoleRoute allowedRoles={['Superadmin']}>
              <AssetTrackingPage />
            </RoleRoute>
          }
        />
        <Route
          path="gis"
          element={
            <RoleRoute allowedRoles={['Superadmin']}>
              <AssetTrackingPage />
            </RoleRoute>
          }
        />
        <Route
          path="agenda"
          element={
            <RoleRoute allowedRoles={['Superadmin']}>
              <AgendaCalendarPage />
            </RoleRoute>
          }
        />
        <Route
          path="calendar"
          element={
            <RoleRoute allowedRoles={['Superadmin']}>
              <AgendaCalendarPage />
            </RoleRoute>
          }
        />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
    </Suspense>
  );
}

export default function App() {
  // Always play the cinematic pure-code startup animation when the app opens or reloads!
  const [showSplash, setShowSplash] = useState(() => {
    try {
      // Automatically bypass splash in automated testing (e2e)
      if (typeof window !== 'undefined' && (window.navigator?.webdriver || window.__E2E__)) {
        return false;
      }
      const params = new URLSearchParams(window.location.search);
      // Only bypass if explicitly requested via query param (e.g. ?nosplash=1)
      if (params.get('nosplash') === 'true' || params.get('nosplash') === '1') {
        return false;
      }
      return true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    // Enable manual or programmatic replay of the cinematic splash screen from anywhere
    const handleReplaySplash = () => setShowSplash(true);
    window.addEventListener('app:play-splash', handleReplaySplash);
    return () => window.removeEventListener('app:play-splash', handleReplaySplash);
  }, []);

  const handleFinishSplash = React.useCallback(() => {
    setShowSplash(false);
  }, []);

  // Safety fallback: if showSplash is active, ensure it unconditionally unmounts after 3.8s
  useEffect(() => {
    if (!showSplash) return;
    const safetyTimer = setTimeout(() => {
      setShowSplash(false);
    }, 3800);
    return () => clearTimeout(safetyTimer);
  }, [showSplash]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ToastProvider>
          <Toast />
          {showSplash && <StartupSplashScreen onFinish={handleFinishSplash} />}
          <Router>
            <AppRoutes />
          </Router>
        </ToastProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
