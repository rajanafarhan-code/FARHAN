export function Footer() {
  return (
    <footer className="border-t border-slate-200 px-4 py-10 dark:border-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="font-heading font-bold">Gadget Gali</p>
        <nav className="mt-4 flex flex-wrap gap-5 text-sm text-slate-600 dark:text-slate-300" aria-label="Footer navigation">
          <a href="/about">About</a><a href="/contact">Contact</a><a href="/faq">FAQ</a><a href="/policies">Policies</a>
        </nav>
        <p class="mt-8 text-sm text-slate-500">© {new Date().getFullYear()} Gadget Gali</p>
      </div>
    </footer>
  );
}
