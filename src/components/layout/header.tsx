import { ShoppingBag, Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <a className="sr-only focus:not-sr-only" href="#main-content">Skip to content</a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" className="font-heading text-xl font-bold" aria-label="Gadget Gali home"><span class="text-[var(--brand-accent)]">G</span>adget Gali</a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          <a href="/shop">Shop</a><a href="/wholesale">Wholesale</a><a href="/track">Track order</a>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" className="rounded-lg p-2 md:hidden" aria-label="Open menu"><Menu size={20} /></button>
          <a href="/cart" className="rounded-lg p-2" aria-label="Shopping cart"><ShoppingBag size={20} /></a>
        </div>
      </div>
    </header>
  );
}
