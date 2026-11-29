export function AnnouncementBar({ text }: { text: string }) {
  return (
    <div className="relative overflow-hidden bg-[var(--brand-main)] px-4 py-2 text-center text-sm font-medium text-white" role="region" aria-label="Store announcement">
      <p>{text}</p>
    </div>
  );
}
