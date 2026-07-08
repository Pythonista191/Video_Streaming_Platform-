import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { HomePage } from '@/pages/HomePage';
import { WatchPage } from '@/pages/WatchPage';
import { CategoryPage } from '@/pages/CategoryPage';
import { CreatorStudioPage } from '@/pages/CreatorStudioPage';
import { BillingPage } from '@/pages/BillingPage';
import { LoginPage } from '@/pages/LoginPage';
import { SignupPage } from '@/pages/SignupPage';
import { AdminModerationPage } from '@/pages/AdminModerationPage';
import { ProtectedRoute } from './ProtectedRoute';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CategoryPage />} />
            <Route path="/watch/:id" element={<WatchPage />} />
            <Route path="/creator" element={<CreatorStudioPage />} />
            <Route path="/billing" element={<BillingPage />} />
            <Route path="/moderation" element={<AdminModerationPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
