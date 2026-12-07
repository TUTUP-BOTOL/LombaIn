
import Link from "next/link";

export default function HistoryPage() {
  return (
    <main className="min-h-screen bg-[#0b1120] px-5 py-16 text-white">
      <div className="mx-auto max-w-7xl">

        {/* TOMBOL KEMBALI */}
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-indigo-500 hover:bg-indigo-500/10 hover:text-white"
        >
          <span>←</span>
          Kembali
        </Link>

        {/* HEADER */}
        <p className="text-sm font-semibold text-indigo-400">
          DAFTARINHUB
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          Riwayat Pendaftaran
        </h1>

        <p className="mt-4 text-slate-400">
          Lihat seluruh kompetisi yang pernah kamu daftarkan.
        </p>

        {/* EMPTY STATE */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#151e30] p-10 text-center">

          <div className="text-4xl">📋</div>

          <h2 className="mt-4 text-xl font-semibold">
            Belum Ada Riwayat
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Riwayat pendaftaran kompetisimu akan muncul di sini.
          </p>

        </div>

      </div>
    </main>
  );
}
