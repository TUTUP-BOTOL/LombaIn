
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const competitions = [
  {
    id: 1,
    title: "Web Design Competition",
    category: "Teknologi",
    description:
      "Tunjukkan kreativitasmu dalam merancang website modern dan inovatif.",
    date: "20 Januari 2027",
    fee: "Rp50.000",
    color: "#4338ca",
  },
  {
    id: 2,
    title: "Business Plan Competition",
    category: "Bisnis",
    description:
      "Kembangkan ide bisnis kreatif menjadi solusi masa depan.",
    date: "25 Januari 2027",
    fee: "Rp35.000",
    color: "#0f766e",
  },
  {
    id: 3,
    title: "UI/UX Design Challenge",
    category: "Teknologi",
    description:
      "Buat pengalaman digital yang menarik dan mudah digunakan.",
    date: "10 Februari 2027",
    fee: "Gratis",
    color: "#7e22ce",
  },
  {
    id: 4,
    title: "National Essay Competition",
    category: "Akademik",
    description:
      "Sampaikan gagasan dan pemikiran kritismu melalui tulisan.",
    date: "15 Februari 2027",
    fee: "Rp25.000",
    color: "#b45309",
  },
  {
    id: 5,
    title: "Photography Competition",
    category: "Seni",
    description:
      "Abadikan cerita dan kreativitas melalui karya fotografi.",
    date: "20 Februari 2027",
    fee: "Rp20.000",
    color: "#be185d",
  },
  {
    id: 6,
    title: "Innovation Challenge",
    category: "Teknologi",
    description:
      "Ciptakan inovasi teknologi yang bermanfaat bagi masyarakat.",
    date: "28 Februari 2027",
    fee: "Gratis",
    color: "#0369a1",
  },
];

export default function CompetitionsPage() {
  return (
    <main className="min-h-screen bg-[#0b1120] text-white">

      <Navbar />

      <section className="px-5 py-16 lg:px-8">

        <div className="mx-auto max-w-7xl">

          {/* HEADER */}
          <div className="mb-12">

            {/* TOMBOL KEMBALI */}
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-indigo-500 hover:bg-indigo-500/10 hover:text-white"
            >
              <span>←</span>
              Kembali
            </Link>

            <p className="text-sm font-semibold tracking-wider text-indigo-400">
              DAFTARINHUB
            </p>

            <h1 className="mt-3 text-3xl font-bold md:text-5xl">
              Jelajahi Kompetisi
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
              Temukan berbagai kompetisi menarik dan
              kesempatan untuk mengembangkan potensimu.
            </p>

          </div>

          {/* STATISTIK */}
          <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-[#151e30] p-5">
              <p className="text-sm text-slate-400">
                Total Kompetisi
              </p>

              <h2 className="mt-2 text-3xl font-bold text-indigo-400">
                {competitions.length}
              </h2>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#151e30] p-5">
              <p className="text-sm text-slate-400">
                Kategori
              </p>

              <h2 className="mt-2 text-3xl font-bold text-indigo-400">
                4
              </h2>
            </div>

            <div className="col-span-2 rounded-2xl border border-white/10 bg-[#151e30] p-5 md:col-span-1">
              <p className="text-sm text-slate-400">
                Status
              </p>

              <h2 className="mt-2 text-xl font-bold text-green-400">
                Pendaftaran Dibuka
              </h2>
            </div>

          </div>

          {/* DAFTAR KOMPETISI */}
          <div className="mb-7 flex items-center justify-between">

            <h2 className="text-xl font-bold md:text-2xl">
              Semua Kompetisi
            </h2>

          </div>

          {/* COMPETITION CARDS */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {competitions.map((competition) => (
              <article
                key={competition.id}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#151e30] transition duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-xl hover:shadow-indigo-950/30"
              >

                {/* BANNER */}
                <div
                  className="relative flex h-44 items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${competition.color}, #151e30)`,
                  }}
                >

                  <span className="text-6xl font-black text-white/80">
                    {competition.title.charAt(0)}
                  </span>

                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs text-white backdrop-blur">
                    {competition.category}
                  </span>

                </div>

                {/* INFORMASI */}
                <div className="p-5">

                  <span className="text-xs text-green-400">
                    ● Pendaftaran Dibuka
                  </span>

                  <h3 className="mt-3 text-lg font-bold transition group-hover:text-indigo-400">
                    {competition.title}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-400">
                    {competition.description}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-white/10 pt-4">

                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">
                        Tanggal
                      </span>

                      <span className="text-slate-300">
                        {competition.date}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">
                        Biaya
                      </span>

                      <span className="font-semibold text-indigo-400">
                        {competition.fee}
                      </span>
                    </div>

                  </div>

                  <Link
                    href={`/competitions/${competition.id}`}
                    className="mt-5 block rounded-xl bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-500"
                  >
                    Lihat Detail →
                  </Link>

                </div>

              </article>
            ))}

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}
