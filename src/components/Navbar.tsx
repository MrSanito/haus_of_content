import { NAV_LINKS } from '@/data/content';

export function Navbar() {
  return (
    <nav
      aria-label="Primary"
      className="navbar bg-pink text-white px-5 sticky top-0 z-20"
    >
      <div className="flex-1">
        <a href="#top" className="text-2xl font-extrabold tracking-tight">
          HOC
        </a>
      </div>
      <div className="hidden md:flex gap-6 font-medium mr-6">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hover:underline underline-offset-4"
          >
            {link.label}
          </a>
        ))}
      </div>
      <a
        href="#contact"
        className="btn btn-sm rounded-full border-0 bg-ink text-white hover:bg-black"
      >
        Contact us
      </a>
    </nav>
  );
}
