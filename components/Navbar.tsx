
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1120]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold tracking-tight">
          <span className="text-white">DaftarIN</span>
          <span className="text-indigo-400">hub.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-indigo-400">
            Beranda
          </Link>

          <Link href="/competitions" className="text-sm text-slate-300 transition hover:text-white">
            Kompetisi
          </Link>

          <Link href="/history" className="text-sm text-slate-300 transition hover:text-white">
            Riwayat
          </Link>
        </div>

        {/* Login */}
        <div className="hidden md:block">
          <Link
            href="/login"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Masuk
          </Link>
        </div>

        {/* Mobile Navigation */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-lg border border-white/10 px-3 py-2 text-sm text-white">
            Menu ☰
          </summary>

          <div className="absolute right-0 top-12 flex w-48 flex-col gap-4 rounded-xl border border-white/10 bg-[#151e30] p-4 shadow-xl">
            <Link href="/" className="text-sm text-white">Beranda</Link>
            <Link href="/competitions" className="text-sm text-slate-300">Kompetisi</Link>
            <Link href="/history" className="text-sm text-slate-300">Riwayat</Link>
            <Link href="/login" className="rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm text-white">Masuk</Link>
          </div>
        </details>

      </nav>
    </header>
  );
}
