import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/shared/navbar';
import { Footer } from '@/components/shared/footer';

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="mx-auto flex-1 w-full max-w-7xl px-4 py-8 md:px-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
