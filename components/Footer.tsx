
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#080e1b]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-3 lg:px-8">

        <div>
          <h2 className="text-2xl font-extrabold">
            DaftarIN<span className="text-indigo-400">hub.</span>
          </h2>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Temukan kompetisi terbaik, kembangkan potensi,
            dan raih kesempatan untuk berprestasi.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">
            Navigasi
          </h3>

          <div className="flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/" className="hover:text-indigo-400">Beranda</Link>
            <Link href="/competitions" className="hover:text-indigo-400">Kompetisi</Link>
            <Link href="/history" className="hover:text-indigo-400">Riwayat</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">
            Tentang DaftarINhub
          </h3>

          <p className="text-sm leading-relaxed text-slate-400">
            Platform informasi dan pendaftaran kompetisi
            untuk membantu peserta menemukan peluang
            dan mengembangkan kemampuan.
          </p>
        </div>

      </div>

      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} DaftarINhub. All rights reserved.
      </div>
    </footer>
  );
}
