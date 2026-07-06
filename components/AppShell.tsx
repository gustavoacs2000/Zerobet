"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/components/AppProvider";

const navItems = [
  { href: "/", label: "Hoje" },
  { href: "/trilha", label: "Trilha" },
  { href: "/progresso", label: "Progresso" },
  { href: "/sos", label: "SOS" },
  { href: "/ajuda", label: "Ajuda" }
];

export function AppShell({
  title,
  subtitle,
  children
}: {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { state } = useApp();

  return (
    <div className="min-h-screen pb-24">
      <header className="border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <Image src="/icons/icon.svg" width={40} height={40} alt="" className="h-10 w-10 shrink-0" priority />
            <span className="truncate text-lg font-bold text-ink">ZeroBet</span>
          </Link>
          <div className="hidden items-center gap-2 text-sm text-muted sm:flex">
            <span className="rounded-full bg-calm-soft px-3 py-1 font-semibold text-calm">{state.xp} XP</span>
            <span>{state.cleanDaysTotal} dias limpos</span>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 py-6">
        {(title || subtitle) && (
          <div className="mb-6">
            {title && <h1 className="text-2xl font-bold leading-tight text-ink sm:text-3xl">{title}</h1>}
            {subtitle && <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">{subtitle}</p>}
          </div>
        )}
        {children}
      </main>

      {pathname !== "/sos" && (
        <Link
          href="/sos"
          className="fixed bottom-24 right-4 z-30 rounded-full bg-coral px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:brightness-95"
        >
          SOS
        </Link>
      )}

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto grid max-w-5xl grid-cols-5 px-2 py-2">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`mx-1 rounded-md px-2 py-2 text-center text-xs font-semibold transition sm:text-sm ${
                  active ? "bg-calm text-white" : "text-muted hover:bg-calm-soft hover:text-calm"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
