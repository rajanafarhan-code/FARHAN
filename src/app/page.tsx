import { AnnouncementBar } from '@/components/layout/announcement-bar';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default function HomePage() {
  return (
    <>
      <AnnouncementBar text="Free delivery across Pakistan on qualifying orders" />
      <Header />
      <main id="main-content" className="min-h-[60vh]">
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="eyebrow">Gadget Gali</p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-bold tracking-tight sm:text-6xl">Everyday gadgets, thoughtfully selected.</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">Mobile gadgets, kitchen tools, home essentials and trending products delivered across Pakistan.</p>
          <a className="mt-8 inline-flex rounded-lg bg-[var(--brand-main)] px-6 py-3 font-semibold text-white" href="/shop">Shop products</a>
        </section>
      </main>
      <Footer />
    </>
  );
}
