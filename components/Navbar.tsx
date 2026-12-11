
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Trophy,
  ClipboardList,
  Info,
} from "lucide-react";

const navItems = [
  {
    name: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Kompetisi",
    href: "/competitions",
    icon: Trophy,
  },
  {
    name: "Riwayat Pendaftaran",
    href: "/riwayat-pendaftaran",
    icon: ClipboardList,
  },
  {
    name: "Informasi",
    href: "/informasi",
    icon: Info,
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* DESKTOP NAVBAR */}
      <nav className="desktop-navbar glass-panel sticky top-4 z-50 mx-auto hidden w-[95%] max-w-[1400px] items-center justify-between gap-6 rounded-2xl px-6 py-3 md:flex">

        {/* Logo */}
        <Link href="/dashboard" className="flex shrink-0 items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-lg font-bold text-white">
            D
          </div>

          <span className="text-lg font-semibold tracking-wide text-white">
            DaftarIN<span className="text-white/50">hub</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`group relative flex items-center gap-2 rounded-xl px-4 py-3 text-sm transition-all duration-300 ease-out ${isActive
                    ? "bg-white/20 text-white shadow-inner"
                    : "text-white/60 hover:bg-white/10 hover:text-white"
                  }`}
              >
                <Icon
                  size={18}
                  strokeWidth={isActive ? 2.3 : 1.8}
                  className="transition-transform duration-300 group-hover:scale-110"
                />

                <span>{item.name}</span>

                {isActive && (
                  <span className="absolute bottom-1 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-white/80" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Profile */}
        <button className="flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/10 p-1.5 pr-4 transition-all duration-300 hover:bg-white/20">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-slate-300 to-slate-600 text-sm font-bold text-white">
            A
          </div>

          <span className="text-sm text-white">
            My Account
          </span>
        </button>
      </nav>

      {/* MOBILE BOTTOM NAVBAR */}
      <nav
        aria-label="Navigasi utama"
        className="mobile-navbar fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-[100] flex items-center justify-around rounded-[24px] border border-white/25 bg-white/[0.14] px-2 py-2 shadow-[0_8px_35px_rgba(0,0,0,0.22),inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-2xl backdrop-saturate-150 md:hidden"
      >
        {navItems.map((item) => {
          const Icon = item.icon;

          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              aria-label={item.name}
              aria-current={isActive ? "page" : undefined}
              title={item.name}
              className={`mobile-nav-item group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl py-2 transition-all duration-300 ease-out ${isActive
                  ? "text-white"
                  : "text-white/55 hover:text-white/90"
                }`}
            >
              {/* Active Background */}
              <span
                className={`absolute inset-x-2 inset-y-0 -z-10 rounded-2xl transition-all duration-300 ease-out ${isActive
                    ? "scale-100 bg-white/20 opacity-100"
                    : "scale-75 bg-white/10 opacity-0 group-hover:scale-100 group-hover:opacity-100"
                  }`}
              />

              {/* Icon */}
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 1.8}
                className={`transition-all duration-300 ease-out ${isActive
                    ? "-translate-y-0.5 scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.35)]"
                    : "group-hover:scale-110 group-active:scale-90"
                  }`}
              />

              {/* Active Indicator */}
              <span
                className={`h-1 rounded-full bg-white transition-all duration-300 ${isActive ? "w-4 opacity-100" : "w-0 opacity-0"
                  }`}
              />
            </Link>
          );
        })}
      </nav>
    </>
  );
}
