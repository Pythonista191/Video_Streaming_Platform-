import { Link } from 'react-router-dom';
import { ThemeToggle } from './theme-toggle';

export function Navbar() {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link to="/" className="text-lg font-semibold tracking-tight text-foreground">
          StreamCM
        </Link>
        <nav className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link to="/catalog" className="transition hover:text-foreground">Catalog</Link>
          <Link to="/creator" className="transition hover:text-foreground">Creator</Link>
          <Link to="/billing" className="transition hover:text-foreground">Billing</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
