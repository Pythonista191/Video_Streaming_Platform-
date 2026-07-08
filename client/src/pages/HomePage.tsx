import { useEffect, useState } from 'react';
import { VideoCard } from '@/components/shared/video-card';
import { useCatalog } from '@/features/catalog/hooks/useCatalog';
import { axiosClient } from '@/api/axiosClient';

export function HomePage() {
  const { data, isLoading, isError } = useCatalog();
  const [profile, setProfile] = useState<{ id: string; email: string; role: string } | null>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await axiosClient.get('/users/me');
        setProfile(response.data.data);
      } catch {
        setProfile(null);
      }
    }

    loadProfile();
  }, []);

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary">Welcome back</p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Discover your next favorite stream</h1>
        <p className="text-sm text-muted-foreground">Your signed-in workspace is now connected to the catalog and profile endpoints.</p>
      </div>

      {profile && (
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm font-medium text-foreground">Signed in as {profile.email}</p>
          <p className="text-sm text-muted-foreground">Role: {profile.role}</p>
        </div>
      )}

      {isLoading && <p className="text-sm text-muted-foreground">Loading catalog…</p>}
      {isError && <p className="text-sm text-destructive">Unable to load catalog right now.</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.isArray(data?.data) && data.data.map((video: { id: string; title: string; description: string; category: string }) => (
          <VideoCard key={video.id} {...video} />
        ))}
      </div>
    </section>
  );
}
