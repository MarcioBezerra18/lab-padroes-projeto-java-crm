import { FluentProvider, Spinner } from '@fluentui/react-components';
import { MotionConfig } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { PreviewStateSwitcher } from './components/PreviewStateSwitcher';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { PreviewStateProvider } from './contexts/PreviewStateContext';
import { ThemeProvider, useThemeMode } from './contexts/ThemeContext';
import { ClientDetailPage } from './pages/ClientDetailPage';
import { ClientsPage } from './pages/ClientsPage';
import { CreateAccountPage } from './pages/CreateAccountPage';
import { LoginPage } from './pages/LoginPage';

function ProtectedRoutes() {
  const { user, pending } = useAuth();
  if (pending) {
    return <main className="auth-page"><Spinner label="Carregando seu espaço de trabalho…" /></main>;
  }
  if (!user) return <Navigate to="/login" replace />;
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<ClientsPage />} />
        <Route path="/clients/:id" element={<ClientDetailPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function AppContent() {
  const { mode, theme } = useThemeMode();
  const location = useLocation();

  return (
    <FluentProvider theme={theme} className={`crm-app crm-app--${mode}`}>
      <MotionConfig reducedMotion="user">
        {location.pathname === '/login' || location.pathname === '/create-account' ? (
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/create-account" element={<CreateAccountPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        ) : (
          <ProtectedRoutes />
        )}
        <PreviewStateSwitcher />
      </MotionConfig>
    </FluentProvider>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <PreviewStateProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </PreviewStateProvider>
    </ThemeProvider>
  );
}
