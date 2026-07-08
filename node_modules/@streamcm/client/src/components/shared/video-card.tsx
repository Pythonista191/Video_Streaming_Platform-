import { Link } from 'react-router-dom';

export type VideoCardProps = {
  id: string;
  title: string;
  description: string;
  category: string;
};

export function VideoCard({ id, title, description, category }: VideoCardProps) {
  return (
    <Link to={`/watch/${id}`} className="block rounded-lg border border-border bg-card p-4 shadow-sm transition hover:-translate-y-0.5">
      <div className="mb-3 h-32 rounded-md bg-secondary" />
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{category}</p>
      <h3 className="mt-2 text-base font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </Link>
  );
}
