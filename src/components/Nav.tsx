"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menus = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-10 bg-black/80 backdrop-blur">
      <nav className="mx-auto max-w-5xl px-4 py-3 flex gap-4">
        {menus.map(m => (
          <Link
            key={m.href}
            href={m.href}
            className={`text-sm ${pathname === m.href ? "font-bold underline" : "opacity-80 hover:opacity-100"}`}
          >
            {m.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
