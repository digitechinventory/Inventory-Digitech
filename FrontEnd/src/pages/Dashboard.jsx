import React, { Suspense, lazy } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import MobileHomeDashboard from '../components/dashboard/MobileHomeDashboard.jsx';

const SuperadminDashboard = lazy(() => import('./superadmin/SuperadminDashboard.jsx'));
const AdminDashboard = lazy(() => import('./admin/AdminDashboard.jsx'));
const UserDashboard = lazy(() => import('./user/UserDashboard.jsx'));

/**
 * Dynamic Multi-Role IMS Dashboard Dispatcher
 * 
 * - Mobile Experience (< lg):
 *   Renders the unified MobileHomeDashboard matching reference layout with
 *   Digitech login card crimson/slate-950 palette, circular gauge meter,
 *   3 white stat cards, OLT attention list, and role-specific small clickable menus.
 * 
 * - Desktop Experience (>= lg):
 *   Dispatches to dedicated desktop role dashboard views:
 *   - Superadmin: pages/superadmin/SuperadminDashboard.jsx
 *   - Admin: pages/admin/AdminDashboard.jsx
 *   - User (Teknisi): pages/user/UserDashboard.jsx
 */
export default function Dashboard({ mode }) {
  const { role } = useAuth();
  const normalizedRole = role || 'User';

  const renderDesktopDashboard = () => {
    if ((mode === 'superadmin' || mode === 'overview') && normalizedRole === 'Superadmin') {
      return <SuperadminDashboard />;
    }
    if (mode === 'admin' && ['Admin', 'Superadmin'].includes(normalizedRole)) {
      return <AdminDashboard />;
    }
    if (mode === 'user') {
      return <UserDashboard />;
    }

    if (normalizedRole === 'Superadmin') return <SuperadminDashboard />;
    if (normalizedRole === 'Admin') return <AdminDashboard />;
    return <UserDashboard />;
  };

  return (
    <div>
      {/* Mobile View: High-fidelity Mobile Home Dashboard */}
      <div className="block lg:hidden">
        <MobileHomeDashboard />
      </div>

      {/* Desktop View: Full-featured desktop role dashboard */}
      <div className="hidden lg:block">
        <Suspense
          fallback={
            <div className="flex items-center justify-center min-h-[50vh] text-xs font-mono text-slate-400">
              Memuat dashboard...
            </div>
          }
        >
          {renderDesktopDashboard()}
        </Suspense>
      </div>
    </div>
  );
}
