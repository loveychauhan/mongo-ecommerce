export default function Footer() {
  return <div className="border-t border-stone-200 py-10 text-stone-600">
    <div className="flex flex-wrap justify-between gap-8">
      <div className="max-w-sm"><p className="text-2xl font-semibold text-stone-900">Neu.</p>
        <p className="mt-2 text-sm leading-6">A curated fashion storefront for everyday style.</p></div>
      <nav className="flex flex-wrap gap-5 text-sm">
        <a href="/">Home</a><a href="/collection">Collections</a><a href="/about">About</a><a href="/contact">Contact</a>
        {import.meta.env.VITE_ADMIN_URL && <a href={import.meta.env.VITE_ADMIN_URL}>Admin portal</a>}
      </nav>
    </div>
    <p className="mt-8 text-xs text-stone-500">© {new Date().getFullYear()} Neu</p>
  </div>;
}
