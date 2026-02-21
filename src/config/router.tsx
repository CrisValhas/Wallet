import { BrowserRouter, Routes, Route, Navigate, useParams, Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { usePartnerStore } from '../hooks/usePartnerStore';
import { useAuthStore } from '../hooks/useAuthStore';
import { Layout } from '../components/Layout';
import { Dashboard } from '../pages/Dashboard';
import { ExpenseManager } from '../pages/ExpenseManager';
import { ExpenseDetail } from '../pages/ExpenseDetail';
import { Login } from '../pages/Login';
import { Welcome } from '../pages/Welcome';

// Resolves partner from URL and loads config
// Also detects partner change while authenticated → forces logout
const PartnerRoute = ({ children }: { children: React.ReactNode }) => {
  const { partner } = useParams<{ partner?: string }>();
  const { loadPartnerConfig } = usePartnerStore();
  const { partnerSlug, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    loadPartnerConfig(partner);
  }, [partner, loadPartnerConfig]);

  useEffect(() => {
    // Force logout when navigating to a different partner while authenticated.
    // Compare against the URL slug stored at login time (not user.partnerId which may be a UUID).
    if (isAuthenticated && partnerSlug && partner && partnerSlug !== partner) {
      logout();
    }
  }, [partner, isAuthenticated, partnerSlug, logout]);

  return <>{children}</>;
};

// Protects routes — redirects to login if not authenticated or wrong partner
const AuthGuard = () => {
  const { isAuthenticated, isInitializing, partnerSlug } = useAuthStore();
  const { partner } = useParams<{ partner?: string }>();

  // Wait for session restoration before deciding
  if (isInitializing) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', fontSize: '16px', color: '#666' }}>
        Iniciando sesión…
      </div>
    );
  }

  // Not logged in
  if (!isAuthenticated) {
    return <Navigate to={`/${partner ?? 'default'}/login`} replace />;
  }

  // Logged in but URL belongs to a different partner → redirect to that partner's login
  if (partnerSlug && partner && partnerSlug !== partner) {
    return <Navigate to={`/${partner}/login`} replace />;
  }

  return <Outlet />;
};

// Initialise session from localStorage on app start
const AppInit = ({ children }: { children: React.ReactNode }) => {
  const { initFromStorage } = useAuthStore();
  useEffect(() => { initFromStorage(); }, [initFromStorage]);
  return <>{children}</>;
};

export const Router = () => {
  return (
    <BrowserRouter>
      <AppInit>
        <Routes>
          {/* Auth — wrapped in PartnerRoute so partner theme loads on login page too */}
          <Route path="/:partner/login" element={<PartnerRoute><Login /></PartnerRoute>} />

          {/* Protected routes under /:partner */}
          <Route path="/:partner" element={<PartnerRoute><AuthGuard /></PartnerRoute>}>
            <Route path="dashboard"       element={<Layout><Dashboard /></Layout>} />
            <Route path="expense-manager" element={<Layout><ExpenseManager /></Layout>} />
            <Route path="expense-detail"  element={<Layout><ExpenseDetail /></Layout>} />
          </Route>

          {/* Welcome — partner selector, no auth needed */}
          <Route path="/" element={<Welcome />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppInit>
    </BrowserRouter>
  );
};
