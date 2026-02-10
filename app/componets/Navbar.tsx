// components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur dark:bg-black/60">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border">
            K
          </span>
          <span>Karim</span>
        </Link>

        {/* Links */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            href="/about"
          >
            About
          </Link>
          <Link
            className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            href="/projects"
          >
            Projects
          </Link>
          <Link
            className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            href="/skills"
          >
            Skills
          </Link>
          <Link
            className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            href="/contact"
          >
            Contact
          </Link>

          {/* CTA */}
          <Link
            href="/contact"
            className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90 dark:bg-white dark:text-black"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile button (simple) */}
        <Link
          href="/#contact"
          className="md:hidden rounded-xl bg-black px-3 py-2 text-sm font-medium text-white hover:opacity-90 dark:bg-white dark:text-black"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}
