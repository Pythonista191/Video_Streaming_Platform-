import { Outlet } from 'react-router-dom';

export function CreatorLayout() {
  return (
    <div className="space-y-6">
      <Outlet />
    </div>
  );
}
